console.log("The plugin load successfully!");

for (const path of Object.keys(plugin.files).sort()) {
    if (/\.json$/i.test(path)) {
        try {
            const raw = plugin.files[path];
            const data = JSON.parse(raw);
            
            console.log(path, data);
        } catch (error) {
            console.error(`Failed to parse JSON file "${path}":`, error);
        }
    }
}