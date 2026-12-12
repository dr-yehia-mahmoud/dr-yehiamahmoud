document.addEventListener('DOMContentLoaded', function() {
    var signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var fullname = document.getElementById('fullname').value.trim();
            var phone = document.getElementById('phone') ? document.getElementById('phone').value.trim() : '';
            var password = document.getElementById('signup-password').value;
            var confirmPassword = document.getElementById('confirm-password').value;

            if (password !== confirmPassword) {
                alert('كلمة السر وتأكيد كلمة السر غير متطابقتين');
                return;
            }
            if (phone) {
                localStorage.setItem('user_' + phone, JSON.stringify({ name: fullname, phone: phone }));
            }
            localStorage.setItem('studentName', fullname);
            alert('مرحباً بك يا ' + fullname + '، تم إنشاء حسابك في منصة الدكتور يحيى محمود بنجاح.');
            window.location.href = 'dashboard.html';
        });
    }

    var loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var loginNameInput = document.getElementById('login-name');
            var phoneInput = document.getElementById('phone');
            var enteredName = loginNameInput ? loginNameInput.value.trim() : '';
            var phone = phoneInput ? phoneInput.value.trim() : '';
            
            var studentName = '';
            
            if (enteredName) {
                studentName = enteredName;
            } else if (phone && localStorage.getItem('user_' + phone)) {
                try {
                    var userData = JSON.parse(localStorage.getItem('user_' + phone));
                    studentName = userData.name;
                } catch(err) {
                    studentName = '';
                }
            }
            
            if (!studentName) {
                studentName = localStorage.getItem('studentName') || 'الطالب';
            }
            
            localStorage.setItem('studentName', studentName);
            alert('مرحباً بك يا ' + studentName + '، تم تسجيل الدخول بنجاح.');
            window.location.href = 'dashboard.html';
        });
    }

    var studentNameSpan = document.getElementById('student-name');
    if (studentNameSpan) {
        var savedName = localStorage.getItem('studentName') || 'الطالب';
        studentNameSpan.textContent = savedName;
    }

    var logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('studentName');
            window.location.href = 'index.html';
        });
    }
});

function submitQuiz() {
    var resultBox = document.getElementById('quiz-result');
    if (resultBox) {
        resultBox.style.display = 'block';
        resultBox.innerHTML = 'أحسنت! درجتك هي 100% (2/2). تم اجتياز اختبار د. يحيى محمود بنجاح.';
    }
}

function filterLectures() {
    var input = document.getElementById('search-input').value.toLowerCase();
    var cards = document.querySelectorAll('.course-card');
    for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var title = card.querySelector('.lecture-title').textContent.toLowerCase();
        if (title.indexOf(input) !== -1) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    }
}