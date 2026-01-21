// modify.js
console.log('modify.js 실행');

// =========================
// CSS 로딩
// =========================
const CSS_FILE_PATH = '/resources/css/modify.css';
const linkEle = document.createElement('link');
linkEle.rel = 'stylesheet';
linkEle.type = 'text/css';
linkEle.href = CSS_FILE_PATH;
document.head.appendChild(linkEle);

// =========================
// DOM 로딩 이후 실행
// =========================
document.addEventListener('DOMContentLoaded', () => {

    const f = document.forms[0];
    if (!f) {
        console.error('form not found');
        return;
    }

    // =========================
    // 버튼 이벤트
    // =========================
    document.querySelectorAll("button").forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.id;

            if (type === 'modifyBtn') {
                modify();
            } else if (type === 'removeBtn') {
                remove();
            } else if (type === 'indexBtn') {
                moveIndex();
            }
        });
    });

    // =========================
    // 게시글 수정
    // =========================
    function modify() {

        if (f.title.value.trim() === '') {
            alert("제목을 입력해주세요.");
            return;
        }
        if (f.content.value.trim() === '') {
            alert("내용을 입력해주세요.");
            return;
        }

        // -------------------------
        // 기존 attachList hidden 제거
        // -------------------------
        f.querySelectorAll("input[name^='attachList']").forEach(e => e.remove());

        // -------------------------
        // 화면에 남아있는 첨부파일 기준으로 attachList 재생성
        // -------------------------
        const liElements = document.querySelectorAll('.uploadResult ul li');

        liElements.forEach((li, index) => {
            const uuid = li.dataset.uuid;
            const uploadPath = li.dataset.path;
            const fileName = li.dataset.filename;

            if (!uuid || !uploadPath || !fileName) return;

            appendHidden(`attachList[${index}].uuid`, uuid);
            appendHidden(`attachList[${index}].uploadPath`, uploadPath);
            appendHidden(`attachList[${index}].fileName`, fileName);
        });

        // -------------------------
        // pageNum / amount 유지
        // -------------------------
        const storageData = getStorageData();

        appendOrUpdateHidden('pageNum', storageData.pageNum);
        appendOrUpdateHidden('amount', storageData.amount);

        // -------------------------
        // submit
        // -------------------------
        f.action = '/board/modify';
        f.method = 'post';
        f.submit();
    }

    // =========================
    // 게시글 삭제
    // =========================
    function remove() {
        if (!confirm("글을 삭제하시겠습니까?")) return;

        const bnoEle = f.bno;

        f.innerHTML = '';
        f.appendChild(bnoEle);

        const storageData = getStorageData();
        appendHidden('pageNum', storageData.pageNum);

        f.action = '/board/remove';
        f.method = 'post';
        f.submit();
    }

    // =========================
    // 유틸 함수
    // =========================
    function appendHidden(name, value) {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = name;
        input.value = value;
        f.appendChild(input);
    }

    function appendOrUpdateHidden(name, value) {
        let input = f.querySelector(`input[name='${name}']`);
        if (!input) {
            input = document.createElement('input');
            input.type = 'hidden';
            input.name = name;
            f.appendChild(input);
        }
        input.value = value;
    }
});
