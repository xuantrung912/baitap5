// Khởi tạo mảng lưu trữ các số nguyên
let integerArray = [];
let floatArray = [];

// Hàm thêm số nguyên vào mảng
function addNumber() {
    let numValue = document.getElementById('inputNumber').value;
    if (numValue !== "") {
        integerArray.push(parseInt(numValue, 10));
        document.getElementById('displayArray').innerText = JSON.stringify(integerArray);
        document.getElementById('inputNumber').value = "";
    }
}

// 1. Tổng các số dương trong mảng
function sumPositive() {
    let sum = 0;
    for (let i = 0; i < integerArray.length; i++) {
        if (integerArray[i] > 0) {
            sum += integerArray[i];
        }
    }
    document.getElementById('result1').innerText = "Kết quả: " + sum;
}

// 2. Đếm có bao nhiêu số dương trong mảng
function countPositive() {
    let count = 0;
    for (let i = 0; i < integerArray.length; i++) {
        if (integerArray[i] > 0) {
            count++;
        }
    }
    document.getElementById('result2').innerText = "Kết quả: " + count;
}

// 3. Tìm số nhỏ nhất trong mảng
function findMin() {
    if (integerArray.length === 0) return;
    let minVal = integerArray[0];
    for (let i = 1; i < integerArray.length; i++) {
        if (integerArray[i] < minVal) {
            minVal = integerArray[i];
        }
    }
    document.getElementById('result3').innerText = "Kết quả: " + minVal;
}

// 4. Tìm số dương nhỏ nhất trong mảng
function findMinPositive() {
    let minPos = -1;
    for (let i = 0; i < integerArray.length; i++) {
        if (integerArray[i] > 0) {
            if (minPos === -1 || integerArray[i] < minPos) {
                minPos = integerArray[i];
            }
        }
    }
    document.getElementById('result4').innerText = minPos !== -1 ? "Kết quả: " + minPos : "Kết quả: Không có số dương";
}

// 5. Tìm số chẵn cuối cùng trong mảng. Nếu không có giá trị chẵn thì trả về -1
function findLastEven() {
    let lastEven = -1;
    for (let i = integerArray.length - 1; i >= 0; i--) {
        if (integerArray[i] % 2 === 0) {
            lastEven = integerArray[i];
            break;
        }
    }
    document.getElementById('result5').innerText = "Kết quả: " + lastEven;
}

// 6. Đổi chỗ 2 giá trị trong mảng theo vị trí
function swapElements() {
    let idx1 = parseInt(document.getElementById('index1').value, 10);
    let idx2 = parseInt(document.getElementById('index2').value, 10);
    
    if (!isNaN(idx1) && !isNaN(idx2) && idx1 >= 0 && idx1 < integerArray.length && idx2 >= 0 && idx2 < integerArray.length) {
        let temp = integerArray[idx1];
        integerArray[idx1] = integerArray[idx2];
        integerArray[idx2] = temp;
        
        // Cập nhật lại giao diện hiển thị mảng
        document.getElementById('displayArray').innerText = JSON.stringify(integerArray);
        document.getElementById('result6').innerText = "Kết quả: Đã đổi chỗ vị trí " + idx1 + " và " + idx2;
    } else {
        document.getElementById('result6').innerText = "Kết quả: Vị trí không hợp lệ";
    }
}

// 7. Sắp xếp mảng theo thứ tự tăng dần
function sortAscending() {
    // Tạo bản sao của mảng và sắp xếp
    let sortedArray = [...integerArray].sort((a, b) => a - b);
    document.getElementById('result7').innerText = "Kết quả: " + JSON.stringify(sortedArray);
}

// Hàm hỗ trợ kiểm tra số nguyên tố
function checkPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// 8. Tìm số nguyên tố đầu tiên trong mảng. Nếu không có trả về -1
function findFirstPrime() {
    let firstPrime = -1;
    for (let i = 0; i < integerArray.length; i++) {
        if (checkPrime(integerArray[i])) {
            firstPrime = integerArray[i];
            break;
        }
    }
    document.getElementById('result8').innerText = "Kết quả: " + firstPrime;
}

// Hàm thêm số thực vào mảng (cho chức năng 9)
function addFloat() {
    let floatVal = document.getElementById('inputFloat').value;
    if (floatVal !== "") {
        floatArray.push(parseFloat(floatVal));
        document.getElementById('displayFloatArray').innerText = JSON.stringify(floatArray);
        document.getElementById('inputFloat').value = "";
    }
}

// 9. Nhập thêm 1 mảng số thực, tìm xem trong mảng có bao nhiêu số nguyên
function countIntegers() {
    let intCount = 0;
    for (let i = 0; i < floatArray.length; i++) {
        if (Number.isInteger(floatArray[i])) {
            intCount++;
        }
    }
    document.getElementById('result9').innerText = "Kết quả: Tìm thấy " + intCount + " số nguyên.";
}

// 10. So sánh số lượng số dương và số lượng số âm
function comparePositiveNegative() {
    let posCount = 0;
    let negCount = 0;
    
    for (let i = 0; i < integerArray.length; i++) {
        if (integerArray[i] > 0) posCount++;
        else if (integerArray[i] < 0) negCount++;
    }
    
    let msg = "";
    if (posCount > negCount) {
        msg = "Số dương > Số âm (" + posCount + " > " + negCount + ")";
    } else if (posCount < negCount) {
        msg = "Số âm > Số dương (" + negCount + " > " + posCount + ")";
    } else {
        msg = "Số dương = Số âm (" + posCount + " = " + negCount + ")";
    }
    
    document.getElementById('result10').innerText = "Kết quả: " + msg;
}
