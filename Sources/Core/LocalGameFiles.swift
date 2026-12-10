import Foundation

/// Gói file cục bộ; mọi đường dẫn tính từ Documents, giữ nguyên manifest nguồn.
public struct LocalGameFilePackage: Codable, Sendable {
    public var format: String
    public var version: Int
    public var id: String
    public var bundleID: String
    public var requiredDirectories: [String]
    public var files: [Entry]

    public struct Entry: Codable, Sendable {
        public var relativePath: String
        public var sha256: String
        public var data: Data
    }
}

public struct LocalGameFileError: LocalizedError {
    public let errorDescription: String?
    init(_ message: String) { errorDescription = message }
}

/// Chỉ thao tác trong Documents đã được caller cung cấp; không mở rộng quyền truy cập.
public final class LocalGameFileInstaller {
    public static let maxPackageBytes = 48 * 1024 * 1024
    private static let lock = NSLock()
    private let root: URL
    private let state: URL
    private let bundleIDs: [String]
    private let fm = FileManager.default

    private struct Record: Codable {
        var path: String
        var installedHash: String
        var originalHash: String?
        var backupName: String
    }
    private struct Journal: Codable {
        var version: Int
        var packageID: String
        var bundleID: String
        var documentsPath: String
        var records: [Record]
    }
    private var journalURL: URL { state.appendingPathComponent("journal.json") }

    public init(documents: URL, backups: URL, bundleIDs: [String]) {
        self.root = documents.standardizedFileURL.resolvingSymlinksInPath()
        self.bundleIDs = bundleIDs
        self.state = backups.appendingPathComponent(Self.hash(Data(bundleIDs.sorted().joined(separator: "|").utf8)), isDirectory: true)
    }

    public static func hash(_ data: Data) -> String {
        SHA256.hex(SHA256.digest(Array(data)))
    }

    private func fail(_ message: String) -> LocalGameFileError { LocalGameFileError(message) }

    /// Không chuẩn hóa đường dẫn nguy hiểm thành một đường dẫn có vẻ hợp lệ.
    private func components(_ path: String) throws -> [String] {
        let parts = path.split(separator: "/", omittingEmptySubsequences: false).map(String.init)
        guard !path.isEmpty, path.utf8.count <= 1024, !path.contains("\\"),
              !path.unicodeScalars.contains(where: { CharacterSet.controlCharacters.contains($0) }),
              parts.allSatisfy({ !$0.isEmpty && $0 != "." && $0 != ".." }) else {
            throw fail("Đường dẫn không hợp lệ: \(path)")
        }
        return parts
    }

    private func destination(_ path: String) throws -> URL {
        let parts = try components(path)
        var url = root
        for part in parts {
            url.appendPathComponent(part)
            if (try? fm.destinationOfSymbolicLink(atPath: url.path)) != nil {
                throw fail("Không ghi qua liên kết thư mục: \(path)")
            }
        }
        guard url.standardizedFileURL.path.hasPrefix(root.path + "/"),
              url.resolvingSymlinksInPath().path.hasPrefix(root.path + "/") else {
            throw fail("Đường dẫn vượt ra ngoài Documents: \(path)")
        }
        return url
    }

    private func checkRoot() throws {
        var directory: ObjCBool = false
        guard fm.fileExists(atPath: root.path, isDirectory: &directory), directory.boolValue else {
            throw fail("Không truy cập được Documents của game")
        }
        let stored = state.standardizedFileURL.resolvingSymlinksInPath().path
        guard stored != root.path, !stored.hasPrefix(root.path + "/") else {
            throw fail("Thư mục backup phải nằm ngoài Documents của game")
        }
    }

    private func current(_ url: URL) throws -> Data? {
        guard fm.fileExists(atPath: url.path) else { return nil }
        let attributes = try fm.attributesOfItem(atPath: url.path)
        guard attributes[.type] as? FileAttributeType == .typeRegular,
              ((attributes[.size] as? NSNumber)?.intValue ?? Int.max) <= Self.maxPackageBytes else {
            throw fail("Đích không phải file thường hoặc quá lớn: \(url.lastPathComponent)")
        }
        return try Data(contentsOf: url)
    }

    private func save(_ journal: Journal) throws {
        try JSONEncoder().encode(journal).write(to: journalURL, options: .atomic)
    }

    private func validate(_ package: LocalGameFilePackage) throws {
        guard package.format == "BolaLocalFiles", package.version == 1,
              UUID(uuidString: package.id) != nil, bundleIDs.contains(package.bundleID),
              !package.files.isEmpty, package.files.count <= 128,
              package.requiredDirectories.count <= 128 else {
            throw fail("Gói không hợp lệ hoặc không dành cho game đang chọn")
        }
        var seen = Set<String>()
        var total = 0
        for entry in package.files {
            let url = try destination(entry.relativePath)
            let key = entry.relativePath.precomposedStringWithCanonicalMapping.lowercased()
            guard seen.insert(key).inserted else { throw fail("Trùng đích ghi: \(entry.relativePath)") }
            guard entry.sha256.count == 64, entry.sha256.allSatisfy({ "0123456789abcdefABCDEF".contains($0) }),
                  Self.hash(entry.data) == entry.sha256.lowercased() else {
                throw fail("SHA-256 không khớp: \(entry.relativePath)")
            }
            total += entry.data.count
            guard total <= 32 * 1024 * 1024 else { throw fail("Tổng dữ liệu gói vượt 32 MB") }
            _ = try current(url)
        }
        // Không cho một file đồng thời là thư mục cha của file khác.
        for path in seen {
            guard !seen.contains(where: { $0.hasPrefix(path + "/") }) else {
                throw fail("Xung đột file và thư mục: \(path)")
            }
        }
        for path in package.requiredDirectories {
            let url = try destination(path)
            var isDirectory: ObjCBool = false
            guard fm.fileExists(atPath: url.path, isDirectory: &isDirectory), isDirectory.boolValue else {
                throw fail("Game chưa có thư mục yêu cầu: \(path)")
            }
        }
    }

    /// Preflight cả gói trước khi ghi; journal tồn tại từ trước lần ghi đầu tiên.
    @discardableResult
    public func install(_ encoded: Data) throws -> [String] {
        Self.lock.lock(); defer { Self.lock.unlock() }
        try checkRoot()
        guard encoded.count <= Self.maxPackageBytes else { throw fail("Gói nhập vượt 48 MB") }
        let package = try JSONDecoder().decode(LocalGameFilePackage.self, from: encoded)
        try validate(package)
        guard !fm.fileExists(atPath: journalURL.path) else {
            throw fail("Còn bản backup của gói trước — hãy khôi phục trước khi nhập tiếp")
        }
        try fm.createDirectory(at: state, withIntermediateDirectories: true)
        var records: [Record] = []
        for (index, entry) in package.files.enumerated() {
            let original = try current(destination(entry.relativePath))
            let backupName = "\(index).original"
            if let original { try original.write(to: state.appendingPathComponent(backupName), options: .atomic) }
            records.append(Record(path: entry.relativePath, installedHash: entry.sha256.lowercased(),
                                  originalHash: original.map(Self.hash), backupName: backupName))
        }
        let journal = Journal(version: 1, packageID: package.id, bundleID: package.bundleID,
                              documentsPath: root.path, records: records)
        try save(journal)
        do {
            for (entry, record) in zip(package.files, records) {
                let url = try destination(entry.relativePath)
                let now = try current(url)
                guard now.map(Self.hash) == record.originalHash else {
                    throw fail("File thay đổi trong khi nhập: \(entry.relativePath)")
                }
                try fm.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
                // Kiểm tra lại đích sau khi tạo thư mục.
                let checked = try destination(entry.relativePath)
                try entry.data.write(to: checked, options: .atomic)
                guard try current(checked).map(Self.hash) == record.installedHash else {
                    throw fail("Đọc lại không khớp: \(entry.relativePath)")
                }
            }
            return records.map(\.path)
        } catch {
            let originalError = error
            do { _ = try restoreJournal(journal) }
            catch { throw fail("Nhập lỗi: \(originalError.localizedDescription). Khôi phục chưa xong: \(error.localizedDescription)") }
            throw fail("Nhập lỗi, đã khôi phục bản gốc: \(originalError.localizedDescription)")
        }
    }

    @discardableResult
    public func restore() throws -> [String] {
        Self.lock.lock(); defer { Self.lock.unlock() }
        try checkRoot()
        guard fm.fileExists(atPath: journalURL.path) else { throw fail("Chưa có gói file cục bộ để khôi phục") }
        let data = try Data(contentsOf: journalURL)
        guard data.count <= 1024 * 1024 else { throw fail("Journal không hợp lệ") }
        let journal = try JSONDecoder().decode(Journal.self, from: data)
        return try restoreJournal(journal)
    }

    private func restoreJournal(_ journal: Journal) throws -> [String] {
        guard journal.version == 1, journal.documentsPath == root.path,
              bundleIDs.contains(journal.bundleID), !journal.records.isEmpty,
              journal.records.count <= 128 else { throw fail("Backup không khớp container game hiện tại") }
        // Xác thực toàn bộ backup và đích trước khi khôi phục file đầu tiên.
        var plan: [(Record, URL, Data?)] = []
        var seen = Set<String>()
        for (index, record) in journal.records.enumerated() {
            guard record.backupName == "\(index).original",
                  seen.insert(record.path.precomposedStringWithCanonicalMapping.lowercased()).inserted else {
                throw fail("Journal backup không hợp lệ")
            }
            let url = try destination(record.path)
            var original: Data?
            if let expected = record.originalHash {
                original = try current(state.appendingPathComponent(record.backupName))
                guard original.map(Self.hash) == expected else { throw fail("Backup hỏng: \(record.path)") }
            }
            let hash = try current(url).map(Self.hash)
            guard hash == record.installedHash || hash == record.originalHash else {
                throw fail("Game đã thay đổi file — giữ nguyên và giữ backup: \(record.path)")
            }
            plan.append((record, url, original))
        }
        for (record, url, original) in plan {
            if try current(url).map(Self.hash) == record.originalHash { continue }
            // Không ghi đè bản cập nhật xuất hiện sau preflight.
            guard try current(url).map(Self.hash) == record.installedHash else {
                throw fail("File thay đổi khi khôi phục: \(record.path)")
            }
            if let original { try original.write(to: url, options: .atomic) }
            else { try fm.removeItem(at: url) }
            guard try current(url).map(Self.hash) == record.originalHash else {
                throw fail("Khôi phục không khớp: \(record.path)")
            }
        }
        try fm.removeItem(at: state)
        return journal.records.map(\.path)
    }
}
