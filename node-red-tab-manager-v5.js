const fs = require("fs");
const path = require("path");

module.exports = function(RED) {
    const storageFile = path.join(RED.settings.userDir || process.env.HOME || ".", "tab-manager-folders.json");

    RED.httpAdmin.get("/tab-manager/folders", RED.auth.needsPermission("flows.read"), function(req, res) {
        fs.readFile(storageFile, "utf8", function(err, data) {
            if (err) {
                return res.json({ folders: [], mapping: {} });
            }
            try {
                res.json(JSON.parse(data));
            } catch (e) {
                res.json({ folders: [], mapping: {} });
            }
        });
    });

    RED.httpAdmin.post("/tab-manager/folders", RED.auth.needsPermission("flows.write"), function(req, res) {
        const payload = JSON.stringify(req.body || { folders: [], mapping: {} }, null, 2);
        fs.writeFile(storageFile, payload, "utf8", function(err) {
            if (err) {
                RED.log.error("Tab Manager: Failed to save folders: " + err.message);
                return res.status(500).json({ error: err.message });
            }
            res.json({ status: "ok" });
        });
    });

    RED.plugins.registerPlugin("node-red-tab-manager-v5", {
        // Keeps the pairing with node-red-tab-manager-v5.html
    });
};
