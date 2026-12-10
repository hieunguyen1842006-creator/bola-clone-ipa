import Foundation

let fm = FileManager.default
let temp = fm.temporaryDirectory.appendingPathComponent("Bola-review-" + UUID().uuidString)
try fm.createDirectory(at: temp, withIntermediateDirectories: true)
defer { try? fm.removeItem(at: temp) }
let bundle = "com.garena.game.kgvn"
let root = temp.appendingPathComponent("Documents")
let backups = temp.appendingPathComponent("Backups")
try fm.createDirectory(at: root, withIntermediateDirectories: true)
let installer = LocalGameFileInstaller(documents: root, backups: backups, bundleIDs: [bundle])
var count = 0
func check(_ condition: @autoclosure () throws -> Bool, _ label: String) throws {
    guard try condition() else { fatalError(label) }
    count += 1
}
func reject(_ action: () throws -> Void) -> Bool {
    do { try action(); return false } catch { return true }
}
func package(_ paths: [String]) throws -> Data {
    let bytes = Data("new".utf8)
    return try JSONSerialization.data(withJSONObject: ["format":"BolaLocalFiles", "version":1,
        "id":UUID().uuidString, "bundleID":bundle, "requiredDirectories":[],
        "files":paths.map { ["relativePath":$0, "sha256":LocalGameFileInstaller.hash(bytes), "data":bytes.base64EncodedString()] }])
}
let old = Data("old".utf8)
for name in ["a", "b"] { try old.write(to: root.appendingPathComponent(name)) }
_ = try installer.install(package(["a", "b"]))
let state = backups.appendingPathComponent(LocalGameFileInstaller.hash(Data(bundle.utf8)))
// Mô phỏng app dừng sau file đầu tiên: journal vẫn còn, b còn nguyên bản gốc.
try old.write(to: root.appendingPathComponent("b"))
_ = try installer.restore()
try check(try Data(contentsOf: root.appendingPathComponent("a")) == old, "mixed state a restored")
try check(try Data(contentsOf: root.appendingPathComponent("b")) == old, "mixed state b preserved")
_ = try installer.install(package(["a", "b"]))
try Data("damaged".utf8).write(to: state.appendingPathComponent("1.original"))
try check(reject { _ = try installer.restore() }, "corrupt backup rejected")
try check(try Data(contentsOf: root.appendingPathComponent("a")) == Data("new".utf8), "all backups preflight before restoring a")
try check(fm.fileExists(atPath: state.appendingPathComponent("journal.json").path), "corrupt backup retains journal")
try old.write(to: state.appendingPathComponent("1.original"))
_ = try installer.restore()
try check(try Data(contentsOf: root.appendingPathComponent("a")) == old, "repair backup permits retry")
try check(reject { _ = try installer.install(package(["caf\u{00e9}", "cafe\u{0301}"])) }, "canonical unicode duplicate rejected")
let badGenerated = CommandLine.arguments.dropFirst()
for filename in badGenerated {
    let data = try Data(contentsOf: URL(fileURLWithPath: filename))
    try check(reject { _ = try installer.install(data) }, "generator mismatch expected rejection: \(filename)")
}
print("PASS: \(count) additional review checks; temporary directory only")
