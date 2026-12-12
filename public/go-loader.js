(async function () {
    try {
        const go = new Go();

        const wasmUrl = new URL(
            "main.wasm",
            document.currentScript.src
        );

        const response = await fetch(wasmUrl);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const bytes = await response.arrayBuffer();

        const result = await WebAssembly.instantiate(
            bytes,
            go.importObject
        );

        await go.run(result.instance);
    } catch (error) {
        console.error("[Go] Ошибка запуска:", error);
    }
})();