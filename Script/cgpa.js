// CGPA Calculator Script

let semesterCount = 0;
const semestersContainer = document.getElementById('semestersContainer');
const addSemesterBtn = document.getElementById('addSemesterBtn');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const resultSection = document.getElementById('resultSection');

function addSemester() {
    semesterCount++;
    const semesterId = `semester-${semesterCount}`;
    
    const semesterDiv = document.createElement('div');
    semesterDiv.id = semesterId;
    semesterDiv.style.cssText = 'background: #f9f9f9; padding: 20px; border-radius: 10px; margin-bottom: 20px; border: 2px solid #eee;';
    
    semesterDiv.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
            <h4 style="color: #0f4c81; margin: 0;">Semester ${semesterCount}</h4>
            <button type="button" class="remove-semester-btn" data-id="${semesterId}" style="background: #ff6b6b; color: white; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 0.9rem;">
                <i class="fa-solid fa-trash"></i> Remove
            </button>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div>
                <label style="display: block; color: #333; font-weight: 600; margin-bottom: 5px;">GPA (0-4.0)</label>
                <input type="number" class="semester-gpa" min="0" max="4" step="0.01" placeholder="3.75" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem;"/>
            </div>
            <div>
                <label style="display: block; color: #333; font-weight: 600; margin-bottom: 5px;">Credit Hours</label>
                <input type="number" class="semester-credits" min="0" step="1" placeholder="18" style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 6px; font-size: 1rem;"/>
            </div>
        </div>
    `;
    
    semestersContainer.appendChild(semesterDiv);
    
    // Add remove button listener
    semesterDiv.querySelector('.remove-semester-btn').addEventListener('click', function() {
        semesterDiv.remove();
    });
}

// Add initial semester
addSemester();

addSemesterBtn.addEventListener('click', addSemester);

calculateBtn.addEventListener('click', function() {
    const semesters = document.querySelectorAll('[id^="semester-"]');
    
    if (semesters.length === 0) {
        alert('Please add at least one semester');
        return;
    }
    
    let totalGradePoints = 0;
    let totalCredits = 0;
    let courseCount = 0;
    let isValid = true;
    
    semesters.forEach(semester => {
        const gpaInput = semester.querySelector('.semester-gpa');
        const creditsInput = semester.querySelector('.semester-credits');
        
        const gpa = parseFloat(gpaInput.value);
        const credits = parseFloat(creditsInput.value);
        
        if (isNaN(gpa) || isNaN(credits) || gpa < 0 || gpa > 4 || credits < 0) {
            isValid = false;
            gpaInput.style.borderColor = '#ff6b6b';
            creditsInput.style.borderColor = '#ff6b6b';
            return;
        }
        
        gpaInput.style.borderColor = '#ddd';
        creditsInput.style.borderColor = '#ddd';
        
        totalGradePoints += gpa * credits;
        totalCredits += credits;
        courseCount++;
    });
    
    if (!isValid) {
        alert('Please enter valid GPA (0-4.0) and credit hours for all semesters');
        return;
    }
    
    if (totalCredits === 0) {
        alert('Total credit hours cannot be zero');
        return;
    }
    
    const cgpa = (totalGradePoints / totalCredits).toFixed(2);
    
    document.getElementById('cgpaResult').textContent = cgpa;
    document.getElementById('totalCredits').textContent = totalCredits;
    document.getElementById('totalCourses').textContent = courseCount;
    resultSection.style.display = 'block';
    
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth' });
});

resetBtn.addEventListener('click', function() {
    semestersContainer.innerHTML = '';
    semesterCount = 0;
    resultSection.style.display = 'none';
    addSemester();
});
