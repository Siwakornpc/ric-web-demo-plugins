console.log("The plugin load successfully!");

for (const path of Object.keys(plugin.files).sort()) {
    const file = plugin.files[path];

    if (!file.dir && path === "pack.json") {
        try {
            const rawText = await file.async("string");
            const data = JSON.parse(rawText);
            console.log(path, data);
        } catch (err) {
            console.error(`Failed to parse ${path}:`, err);
        }
    }
}