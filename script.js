const inputs = document.querySelectorAll("input");
inputs.forEach(input => input.addEventListener("input", calculateBill));

function calculateBill() {
  const totalKwh = parseFloat(document.getElementById("totalKwh").value) || 0;
  const hoursPerDay = parseFloat(document.getElementById("hoursPerDay").value) || 0;
  const wbpHoursPerDay = parseFloat(document.getElementById("wbpHours").value) || 0;
  const kFactor = parseFloat(document.getElementById("kFactor").value) || 0;
  const tariff = parseFloat(document.getElementById("tariff").value) || 0;
  const ppjPercent = parseFloat(document.getElementById("ppjPercent").value) || 0;
  const materai = parseFloat(document.getElementById("materai").value) || 0;

  const daysInMonth = 30;
  const totalHoursMonth = hoursPerDay * daysInMonth;
  const wbpHoursMonth = wbpHoursPerDay * daysInMonth;
  const lwbpHoursMonth = totalHoursMonth - wbpHoursMonth;

  if (totalHoursMonth <= 0) {
    document.getElementById("resultBox").classList.add("hidden");
    return;
  }

  const eWbp = totalKwh * (wbpHoursMonth / totalHoursMonth);
  const eLwbp = totalKwh - eWbp;
  const rateWbp = tariff * kFactor;
  const rateLwbp = tariff;
  const costWbp = eWbp * rateWbp;
  const costLwbp = eLwbp * rateLwbp;
  const energyTotal = costWbp + costLwbp;
  const ppj = energyTotal * (ppjPercent / 100);
  const grandTotal = energyTotal + ppj + materai;

  const formatRp = num => "Rp " + num.toLocaleString("id-ID", {minimumFractionDigits: 0, maximumFractionDigits: 0});

  document.getElementById("eWbp").textContent = eWbp.toFixed(2);
  document.getElementById("eLwbp").textContent = eLwbp.toFixed(2);
  document.getElementById("rateWbp").textContent = formatRp(rateWbp);
  document.getElementById("rateLwbp").textContent = formatRp(rateLwbp);
  document.getElementById("costWbp").textContent = formatRp(costWbp);
  document.getElementById("costLwbp").textContent = formatRp(costLwbp);
  document.getElementById("energyTotal").textContent = formatRp(energyTotal);
  document.getElementById("ppj").textContent = formatRp(ppj);
  document.getElementById("materaiOut").textContent = formatRp(materai);
  document.getElementById("grandTotal").textContent = formatRp(grandTotal);

  document.getElementById("resultBox").classList.remove("hidden");
}

// Initial calculation
calculateBill();