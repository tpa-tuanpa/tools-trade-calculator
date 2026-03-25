document.getElementById('calculate').addEventListener('click', function () {
    const balance = parseFloat(document.getElementById('balance').value);
    const riskPercent = parseFloat(document.getElementById('riskPercent').value);
    const slPips = parseFloat(document.getElementById('slPips').value);
    const assetType = document.getElementById('assetType').value;

    if (!slPips || slPips <= 0) {
        alert("Vui lòng nhập Stop Loss!");
        return;
    }

    // 1. Tính số tiền rủi ro (Risk Amount)
    const riskAmount = balance * (riskPercent / 100);

    let lotSize = 0;

    if (assetType === 'forex') {
        // Công thức Forex: Lot = Risk / (SL Pips * Pip Value)
        // Giả sử Pip Value tiêu chuẩn cho 1 lot là $10 (với các cặp đuôi USD)
        lotSize = riskAmount / (slPips * 10);
    } else if (assetType === 'gold') {
        // Công thức Vàng: 1 Pip Vàng thường là 0.1 giá. 1 Lot Gold di chuyển 1 giá = $100.
        // Nếu bạn nhập SL theo Pips (1 pip = 0.1 giá), thì 1 lot 1 pip = $10.
        lotSize = riskAmount / (slPips * 10);
    } else {
        // Cho Crypto/Indices: Tùy sàn nhưng thường Lot = Risk / SL_Price_Distance
        lotSize = riskAmount / slPips;
    }

    document.getElementById('result').innerText = `Khối lượng: ${lotSize.toFixed(2)} Lot`;
});