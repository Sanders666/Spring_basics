console.log('upload.js 실행...');

// 파일 업로드 전처리 관련 내용들
const regex = new RegExp("(.*?)\.(exe|sh|zip|alz)$");
const MAX_SIZE = 5242880;  //5MB

function checkExtension(fileName, fileSize) {
    if(fileSize >= MAX_SIZE){
        alert("파일 사이즈 초과");
        return;
    }
    if(regex.test(fileName)){
        alert("해당 종류의 파일은 업로드할 수 없습니다.");
        return;
    }
    return true;
}

// 비어있는 요소 복사해두기
let uploadDiv = document.querySelector(".uploadDiv");
// 하위 노드까지 복사
let cloneObj = uploadDiv.firstElementChild.cloneNode(true);


// 실제 파일 업로드
document.querySelector('#uploadBtn').addEventListener('click', ()=>{
    const inputFile = document.querySelector('input[type="file"]');
    const files = inputFile.files;
    const formData = new FormData();

    for(let i=0; i<files.length; i++){
        
        if(!checkExtension(files[i].name, files[i].size)){
            return false;
        }
        
        formData.append('uploadFile', files[i]);
    }

    fetch(`/uploadAsyncAction`,
        {
        method : 'post',
        body : formData
        })
        .then(response => response.json())
        .then(data => {
        console.log(data);
        inputFile.value = '';
        showUploadedFile(data);
        })
        .catch(err => console.log(err));
});

// 업로드 완료된 목록 보여주는 함수
let uploadResult = document.querySelector('.uploadResult ul');
function showUploadedFile(uploadResultArr){
    let str = '';
    uploadResultArr.forEach( file => {
        let fileCallPath = encodeURIComponent(
            file.uploadPath + "/" +
            file.uuid + "_" +
            file.fileName
        );
        str += `<li>`;
        str += `<a href="/download?fileName=${fileCallPath}">`;
        str += `${file.fileName}`;
        str += `</a>`;
        str += `<span data-file="${fileCallPath}"> X </span>`;
        str += `</li>`;
    });
    uploadResult.innerHTML = str;
    }

// 위에서 생성된 X에 클릭 이벤트 부여
// 클릭 시 '/deleteFile' 경로로 fetch
// * body : data-file의 값 === fileCallPath
// * api에서는 deleted 라는 문자열을 리턴할 예정
// 업로드 결과 목록(부모)에 이벤트 위임
uploadResult.addEventListener('click', function(e) {

    // 1. 클릭된 요소의 'data-file' 속성값을 직접 가져옴
    const fileCallPath = e.target.getAttribute('data-file');
    // 2. 클릭된 게 SPAN이고, data-file 속성이 존재하는지 확인
    if (e.target.tagName === 'SPAN' && fileCallPath) {
        const targetLi = e.target.closest('li'); // <span>에서 가장 가까운 부모 <li>를 찾아옵

        if (confirm("파일을 삭제하시겠습니까?")) {
            fetch('/deleteFile', {  
            method: 'post',
            body: fileCallPath, 
            headers: { 'Content-Type': 'text/plain' }
            })
            .then(response => response.text())
            .then(data => {
            if (data === 'deleted') {
                targetLi.remove();
            }
            })
            .catch(err => console.log(err));
        }
    }
});
