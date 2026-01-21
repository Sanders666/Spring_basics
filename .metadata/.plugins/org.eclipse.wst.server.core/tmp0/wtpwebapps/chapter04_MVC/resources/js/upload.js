console.log('upload.js 실행');

// =========================
// 파일 업로드 전처리
// =========================
const regex = new RegExp("(.*?)\\.(exe|sh|zip|alz)$");
const MAX_SIZE = 5242880; // 5MB

function checkExtension(fileName, fileSize) {
    if (fileSize >= MAX_SIZE) {
        alert("파일 사이즈 초과");
        return false;
    }
    if (regex.test(fileName)) {
        alert("해당 종류의 파일은 업로드할 수 없습니다.");
        return false;
    }
    return true;
}

// =========================
// DOM 안전 가드
// =========================
document.addEventListener('DOMContentLoaded', () => {

    const uploadUL = document.querySelector('.uploadResult ul');
    const fileInput = document.querySelector('input[type="file"]');

    if (!uploadUL || !fileInput) return;

    // =========================
    // 기존 첨부파일 상태 관리
    // =========================
    let attachFiles = [];

    // JSP에서 출력된 기존 파일 읽기
    document.querySelectorAll(".uploadResult li").forEach(li => {
        attachFiles.push({
            uuid: li.dataset.uuid,
            uploadPath: li.dataset.path,
            fileName: li.dataset.filename
        });
    });

    // =========================
    // 화면 렌더링
    // =========================
    function renderAttachList() {
        uploadUL.innerHTML = '';

        attachFiles.forEach(file => {
            const li = document.createElement('li');
            li.dataset.uuid = file.uuid;
            li.dataset.path = file.uploadPath;
            li.dataset.filename = file.fileName;

            li.innerHTML = `
                ${file.fileName}
                <span data-uuid="${file.uuid}"> X </span>
            `;
            uploadUL.appendChild(li);
        });
    }

    renderAttachList();

    // =========================
    // 파일 업로드
    // =========================
    fileInput.addEventListener('change', async () => {
        const files = fileInput.files;
        const formData = new FormData();

        for (let i = 0; i < files.length; i++) {
            if (!checkExtension(files[i].name, files[i].size)) {
                return;
            }
            formData.append('uploadFile', files[i]);
        }

        try {
            const response = await fetch('/uploadAsyncAction', {
                method: 'post',
                body: formData
            });
            const data = await response.json();

            attachFiles = attachFiles.concat(data);
            renderAttachList();
            fileInput.value = '';
        } catch (err) {
            console.error(err);
        }
    });

    // =========================
    // 파일 삭제 (화면 + 상태만)
    // =========================
    uploadUL.addEventListener('click', async (e) => {
        if (e.target.tagName !== 'SPAN') return;

        const uuid = e.target.dataset.uuid;
        if (!uuid) return;

        if (!confirm("파일을 삭제하시겠습니까?")) return;

        try {
            const response = await fetch('/deleteFile', {
                method: 'post',
                body: uuid,
                headers: { 'Content-Type': 'text/plain' }
            });
            const result = await response.text();

            if (result === 'deleted') {
                attachFiles = attachFiles.filter(f => f.uuid !== uuid);
                renderAttachList();
            }
        } catch (err) {
            console.error(err);
        }
    });

});
