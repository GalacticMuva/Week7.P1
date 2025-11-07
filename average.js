 function validateGrades(g1El, g2El, g3El, errorEl) {
        
        if (g1El.value == "" || g2El.value == "" || g3El.value == "") {
            errorEl.innerHTML = 'ERROR: Please fill in all three grade fields.';
            errorEl.style.display = 'block'; 
            return false;
        }

        let g1 = parseFloat(g1El.value);
        let g2 = parseFloat(g2El.value);
        let g3 = parseFloat(g3El.value);

        if (g1 < 0 || g1 > 100 || g2 < 0 || g2 > 100 || g3 < 0 || g3 > 100) {
            errorEl.innerHTML = 'ERROR: All grades must be between 0 and 100.';
            errorEl.style.display = 'block'; 
            return false;
        }

        errorEl.style.display = 'none';
        return true;
    }

    function calculateAverage() {
        let grade1 = document.getElementById('grade1');
        let grade2 = document.getElementById('grade2');
        let grade3 = document.getElementById('grade3');
        let error = document.getElementById('error');
        let output = document.getElementById('output');

        output.innerHTML = 'Calculating...';

        if (!validateGrades(grade1, grade2, grade3, error)) {
            return; 
        }
        
        let score1 = parseFloat(grade1.value);
        let score2 = parseFloat(grade2.value);
        let score3 = parseFloat(grade3.value);
        
        let totalSum = score1 + score2 + score3;
        let average = totalSum / 3;

        let letterGrade = "";
        let colorClass = ""; 
        
        if (average >= 90) {
            letterGrade = "A";
            colorClass = "text-success"; 
        } else if (average >= 80) {
            letterGrade = "B";
            colorClass = "text-info"; 
        } else if (average >= 70) {
            letterGrade = "C";
            colorClass = "text-warning"; 
        } else if (average >= 60) {
            letterGrade = "D";
            colorClass = "text-danger"; 
        } else {
            letterGrade = "F";
            colorClass = "text-danger"; 
        }
        
        output.innerHTML = 
            '<h4>Calculation Complete:</h4>' +
            '<p>Average Score: <strong>' + average + '</strong></p>' +
            '<p>Final Letter Grade: <strong class="fs-4 ' + colorClass + '">' + letterGrade + '</strong></p>';
    }
