console.log("join.js 실행...");

document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');            
    const useridInput = document.querySelector('[name="userId"]'); 
    const idCheckMsg = document.createElement('span');       
    useridInput.insertAdjacentElement('afterend', idCheckMsg); 

    let isDuplicate = false;

    useridInput.addEventListener('blur', function() {
        const userid = this.value.trim();
        if (!userid) {
            idCheckMsg.textContent = '';
            isDuplicate = false;
            return;
        }

        fetch(`/member/checkId?userid=${encodeURIComponent(userid)}`)
            .then(res => {
                if (!res.ok) throw new Error('네트워크 오류');
                return res.json();
            })
            .then(data => {
                if(data.duplicate){
                    idCheckMsg.textContent = '이미 존재하는 아이디입니다.';
                    idCheckMsg.style.color = 'red';
                    isDuplicate = true;
                } else {
                    idCheckMsg.textContent = '사용 가능한 아이디입니다.';
                    idCheckMsg.style.color = 'green';
                    isDuplicate = false;
                }
            })
            .catch(err => {
                console.error(err);
                idCheckMsg.textContent = '체크 중 오류 발생';
                idCheckMsg.style.color = 'orange';
                isDuplicate = false;
            });
    });

    form.addEventListener('submit', function(e) {
        if(isDuplicate){
            e.preventDefault(); 
            alert('이미 존재하는 아이디입니다. 다른 아이디를 사용하세요.');
            useridInput.focus();
        }
    });
});
