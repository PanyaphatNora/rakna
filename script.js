document.addEventListener('DOMContentLoaded', function() {
    
    // หาปุ่มและเนื้อหาจดหมายในหน้า HTML
    const openLetterBtn = document.getElementById('open-letter-btn');
    const letterContent = document.getElementById('letter-content');

    // เมื่อปุ่มถูกคลิก
    openLetterBtn.addEventListener('click', function() {
        // แสดงเนื้อหาจดหมายโดยการลบคลาส 'hidden' ออก
        letterContent.classList.remove('hidden');

        // ซ่อนปุ่มหลังจากที่กดไปแล้ว เพื่อให้โฟกัสที่จดหมาย
        openLetterBtn.style.display = 'none';
    });
    document.addEventListener('DOMContentLoaded', function() {
    
    // --- โค้ดเดิมสำหรับจดหมายรัก ---
    const openLetterBtn = document.getElementById('open-letter-btn');
    const letterContent = document.getElementById('letter-content');

    openLetterBtn.addEventListener('click', function() {
        letterContent.classList.remove('hidden');
        openLetterBtn.style.display = 'none';
    });
    // --- สิ้นสุดโค้ดเดิม ---


    // =================== ส่วนที่เพิ่มเข้ามาสำหรับ Feedback ===================
    const feedbackForm = document.getElementById('feedback-form');
    const thankYouMessage = document.getElementById('thank-you-message');

    feedbackForm.addEventListener('submit', function(event) {
        // 1. หยุดการทำงานปกติของฟอร์ม (ที่มักจะรีเฟรชหน้าเว็บ)
        event.preventDefault(); 

        // 2. ซ่อนฟอร์มหลังจากกดส่ง
        feedbackForm.style.display = 'none';

        // 3. แสดงข้อความขอบคุณ
        thankYouMessage.classList.remove('hidden');

        // หมายเหตุ: โค้ดส่วนนี้จะแค่ซ่อนฟอร์มและแสดงข้อความขอบคุณ
        // ข้อความที่พิมพ์จะไม่ได้ถูกส่งไปที่ไหนจริง ๆ
        // หากต้องการให้ส่งได้จริง ดูคำอธิบาย "ตัวเลือกเสริม" ด้านล่าง
    });
    // =======================================================================

});
    // --- สิ้นสุดโค้ดเดิม ---
});
