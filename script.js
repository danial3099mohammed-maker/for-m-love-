const secret = "1005";

const messages = [
    "كل شي في حياتي وانتي ملاكي الصغير",
    "انتي الجميله والجمال لكي فقط",
    "اني احبك وحبي وحده لايكفي لكنني افعل كل شي اقدر عليه",
    "الله لايحرمني منك وان يعطيني القوه لاجعلك اسعد انسانه"
];

let step = 0;

const lockDiv = document.getElementById('lock-screen');
const msgDiv = document.getElementById('messages-screen');
const passInput = document.getElementById('password');
const unlockBtn = document.getElementById('unlock');
const errorP = document.getElementById('error');
const messageBox = document.getElementById('message-text');
const nextBtn = document.getElementById('next');

unlockBtn.onclick = () => {
    if (passInput.value === secret) {
        lockDiv.style.display = 'none';
        msgDiv.style.display = 'block';
        messageBox.innerText = messages[0];
    } else {
        errorP.innerText = '❌ كلمة السر خطأ، جربي 1005 (شهر 10 يوم 5) ❌';
        passInput.value = '';
    }
};

nextBtn.onclick = () => {
    step++;
    if (step < messages.length) {
        messageBox.innerText = messages[step];
    } else {
        messageBox.innerText = '✨ أحبك يا زبيدة للأبد ✨';
        nextBtn.style.display = 'none';
    }
};