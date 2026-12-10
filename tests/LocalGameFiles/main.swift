import Foundation

var checks = 0
func check(_ condition: @autoclosure () throws -> Bool, _ label: String) throws {
    guard try condition() else { fatalError("FAIL: \(label)") }
    checks += 1
}
func rejected(_ label: String, _ body: () throws -> Void) throws {
    do { try body() } catch { checks += 1; return }
    fatalError("FAIL: expected rejection: \(label)")
}
let fm = FileManager.default
let temp = fm.temporaryDirectory.appendingPathComponent("Bola-local-files-" + UUID().uuidString, isDirectory: true)
let root = temp.appendingPathComponent("Game/Documents", isDirectory: true)
let backups = temp.appendingPathComponent("BolaBackups", isDirectory: true)
try fm.createDirectory(at: root.appendingPathComponent("Resources/1.64.1/Thanos"), withIntermediateDirectories: true)
defer { try? fm.removeItem(at: temp) }
let bundle = "com.garena.game.kgvn"
let installer = LocalGameFileInstaller(documents: root, backups: backups, bundleIDs: [bundle])
func make(_ entries: [(String, String)], required: [String] = []) throws -> Data {
    let files = entries.map { path, value -> [String: Any] in
        let bytes = Data(value.utf8)
        return ["relativePath": path, "sha256": LocalGameFileInstaller.hash(bytes), "data": bytes.base64EncodedString()]
    }
    return try JSONSerialization.data(withJSONObject: ["format": "BolaLocalFiles", "version": 1,
        "id": UUID().uuidString, "bundleID": bundle, "requiredDirectories": required, "files": files])
}
func change(_ data: Data, _ mutate: (inout [String: Any]) -> Void) throws -> Data {
    var obj = try JSONSerialization.jsonObject(with: data) as! [String: Any]; mutate(&obj)
    return try JSONSerialization.data(withJSONObject: obj)
}
let one = try make([("Resources/1.64.1/KernelLua.pkg.bytes", "new")])
try check(LocalGameFileInstaller.hash(Data("abc".utf8)) == "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad", "real SHA-256")
for p in ["../outside", "/absolute", "a//b", "a/./b", "a/../b", "a\\b", "a\u{0}b"] {
    try rejected("unsafe path \(p)") { _ = try installer.install(make([(p, "x")])) }
}
try rejected("wrong bundle") { _ = try installer.install(change(one) { $0["bundleID"] = "other.game" }) }
try rejected("bad format") { _ = try installer.install(change(one) { $0["version"] = 2 }) }
try rejected("bad hash before writes") {
    _ = try installer.install(change(one) { obj in
        var files = obj["files"] as! [[String: Any]]; files[0]["sha256"] = String(repeating: "0", count: 64); obj["files"] = files
    })
}
try rejected("case insensitive duplicate") { _ = try installer.install(make([("A", "x"), ("a", "y")])) }
try rejected("file-directory overlap") { _ = try installer.install(make([("A", "x"), ("a/b", "y")])) }
try rejected("required resource version missing") { _ = try installer.install(make([("x", "x")], required: ["Resources/9.99"])) }
let outside = temp.appendingPathComponent("outside", isDirectory: true)
try fm.createDirectory(at: outside, withIntermediateDirectories: true)
try fm.createSymbolicLink(at: root.appendingPathComponent("link"), withDestinationURL: outside)
try rejected("symlink escape") { _ = try installer.install(make([("link/must-not-write", "x")])) }
try check(!fm.fileExists(atPath: outside.appendingPathComponent("must-not-write").path), "outside untouched")
let originalPath = root.appendingPathComponent("Resources/1.64.1/KernelLua.pkg.bytes")
let original = Data("ORIGINAL".utf8); try original.write(to: originalPath)
try check(try installer.install(one).count == 1, "install one")
try check(try Data(contentsOf: originalPath) == Data("new".utf8), "write/read actual bytes")
try rejected("second install preserves original backup") { _ = try installer.install(one) }
let restarted = LocalGameFileInstaller(documents: root, backups: backups, bundleIDs: [bundle])
try check(try restarted.restore().count == 1, "restart restore")
try check(try Data(contentsOf: originalPath) == original, "original restored")
try rejected("nothing left to restore") { _ = try restarted.restore() }
// Lỗi I/O thật ở file thứ hai: thư mục cha là file thường.
try Data("obstruction".utf8).write(to: root.appendingPathComponent("blocked"))
try rejected("mid-write rollback") { _ = try installer.install(make([("Resources/1.64.1/KernelLua.pkg.bytes", "changed"), ("blocked/second", "x")])) }
try check(try Data(contentsOf: originalPath) == original, "rollback restored first file")
try check(try Data(contentsOf: root.appendingPathComponent("blocked")) == Data("obstruction".utf8), "unrelated file preserved")
_ = try installer.install(one)
try Data("GAME UPDATE".utf8).write(to: originalPath)
try rejected("restore preserves newer game file and journal") { _ = try installer.restore() }
try check(try Data(contentsOf: originalPath) == Data("GAME UPDATE".utf8), "game update not overwritten")
try Data("new".utf8).write(to: originalPath)
_ = try installer.restore()
try check(try Data(contentsOf: originalPath) == original, "journal retained after conflict")
// Gói thật: khớp đúng sáu đích từ manifest, không đẩy hai .pkg vào Thanos.
if CommandLine.arguments.count > 1 {
    let encoded = try Data(contentsOf: URL(fileURLWithPath: CommandLine.arguments[1]))
    let package = try JSONDecoder().decode(LocalGameFilePackage.self, from: encoded)
    let paths = try installer.install(encoded)
    try check(paths.count == 6, "real package six files")
    try check(paths.contains("Resources/1.64.1/KernelLua.pkg.bytes"), "KernelLua parent path")
    try check(paths.contains("Resources/1.64.1/TS.pkg.bytes"), "TS parent path")
    for entry in package.files {
        try check(try Data(contentsOf: root.appendingPathComponent(entry.relativePath)) == entry.data, "manifest binary \(entry.relativePath)")
    }
    try check(!fm.fileExists(atPath: root.appendingPathComponent("Resources/1.64.1/Thanos/KernelLua.pkg.bytes").path), "no misplaced KernelLua")
    try check(!fm.fileExists(atPath: root.appendingPathComponent("Resources/1.64.1/Thanos/TS.pkg.bytes").path), "no misplaced TS")
    _ = try installer.restore()
    try check(try Data(contentsOf: originalPath) == original, "real package original restored")
    for entry in package.files where entry.relativePath != "Resources/1.64.1/KernelLua.pkg.bytes" {
        try check(!fm.fileExists(atPath: root.appendingPathComponent(entry.relativePath).path), "created file removed \(entry.relativePath)")
    }
}
print("PASS: \(checks) local-file checks; temporary game container only")
