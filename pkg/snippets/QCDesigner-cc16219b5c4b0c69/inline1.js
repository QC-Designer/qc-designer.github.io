
export function download_bytes(name, mime, bytes) {
    const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// callback(picked, name, bytes); picked is false when the dialog was cancelled or the file unreadable.
export function pick_file(accept, callback) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = accept;
    input.style.display = 'none';
    document.body.appendChild(input);
    let done = false;
    const finish = (picked, name, bytes) => {
        if (done) return;
        done = true;
        input.remove();
        callback(picked, name, bytes);
    };
    input.addEventListener('cancel', () => finish(false, '', new Uint8Array()));
    input.addEventListener('change', async () => {
        const file = input.files && input.files[0];
        if (!file) { finish(false, '', new Uint8Array()); return; }
        try {
            finish(true, file.name, new Uint8Array(await file.arrayBuffer()));
        } catch (error) {
            console.error(error);
            finish(false, '', new Uint8Array());
        }
    });
    input.click();
}
