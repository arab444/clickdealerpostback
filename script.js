// Country code to flag emoji mapping
const countryFlags = {
  ID: "🇮🇩",
  US: "🇺🇸",
  GB: "🇬🇧",
  AU: "🇦🇺",
  CA: "🇨🇦",
  DE: "🇩🇪",
  FR: "🇫🇷",
  IT: "🇮🇹",
  ES: "🇪🇸",
  BR: "🇧🇷",
  MX: "🇲🇽",
  AR: "🇦🇷",
  CL: "🇨🇱",
  CO: "🇨🇴",
  PE: "🇵🇪",
  JP: "🇯🇵",
  KR: "🇰🇷",
  CN: "🇨🇳",
  IN: "🇮🇳",
  TH: "🇹🇭",
  VN: "🇻🇳",
  PH: "🇵🇭",
  MY: "🇲🇾",
  SG: "🇸🇬",
  NZ: "🇳🇿",
  ZA: "🇿🇦",
  NG: "🇳🇬",
  EG: "🇪🇬",
  KE: "🇰🇪",
  GH: "🇬🇭",
  RU: "🇷🇺",
  UA: "🇺🇦",
  PL: "🇵🇱",
  NL: "🇳🇱",
  BE: "🇧🇪",
  SE: "🇸🇪",
  NO: "🇳🇴",
  DK: "🇩🇰",
  FI: "🇫🇮",
  PT: "🇵🇹",
  GR: "🇬🇷",
  TR: "🇹🇷",
  SA: "🇸🇦",
  AE: "🇦🇪",
  IL: "🇮🇱",
}

let allData = []
let filteredData = []

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Set default dates (last 7 days)
  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - 7)

  document.getElementById("startDate").valueAsDate = startDate
  document.getElementById("endDate").valueAsDate = endDate

  // Update postback URL with actual domain
  updatePostbackUrl()

  // Load initial data
  loadData()

  // Auto refresh every 30 seconds
  setInterval(loadData, 30000)
})

function updatePostbackUrl() {
  const domain =
    window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
      ? window.location.origin
      : "https://yourdomain.com"

  const url = `${domain}/postback.php?type={type}&country={country}&click_id={click_id}&campaign_id={campaign_id}&revenue={revenue}&ip={ip}`
  document.getElementById("postbackUrl").textContent = url
}

function loadData() {
  fetch("get_data.php")
    .then((response) => response.json())
    .then((data) => {
      allData = data
      applyFilters()
    })
    .catch((error) => {
      console.error("Error loading data:", error)
      document.getElementById("tableBody").innerHTML =
        '<tr><td colspan="7" class="no-data">Error memuat data. Pastikan server PHP berjalan.</td></tr>'
    })
}

function applyFilters() {
  const startDate = document.getElementById("startDate").value
  const endDate = document.getElementById("endDate").value
  const typeFilter = document.getElementById("typeFilter").value

  filteredData = allData.filter((item) => {
    const itemDate = item.timestamp.split(" ")[0]

    const dateMatch = (!startDate || itemDate >= startDate) && (!endDate || itemDate <= endDate)
    const typeMatch = typeFilter === "all" || item.type === typeFilter

    return dateMatch && typeMatch
  })

  updateStats()
  renderTable()
}

function resetFilters() {
  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - 7)

  document.getElementById("startDate").valueAsDate = startDate
  document.getElementById("endDate").valueAsDate = endDate
  document.getElementById("typeFilter").value = "all"

  applyFilters()
}

function updateStats() {
  const clicks = filteredData.filter((item) => item.type === "click").length
  const leads = filteredData.filter((item) => item.type === "lead").length
  const revenue = filteredData.reduce((sum, item) => sum + Number.parseFloat(item.revenue || 0), 0)
  const conversionRate = clicks > 0 ? ((leads / clicks) * 100).toFixed(2) : 0

  document.getElementById("totalClicks").textContent = clicks
  document.getElementById("totalLeads").textContent = leads
  document.getElementById("totalRevenue").textContent = "$" + revenue.toFixed(2)
  document.getElementById("conversionRate").textContent = conversionRate + "%"
}

function renderTable() {
  const tbody = document.getElementById("tableBody")

  if (filteredData.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="no-data">Tidak ada data untuk ditampilkan</td></tr>'
    return
  }

  tbody.innerHTML = filteredData
    .map((item) => {
      const flag = countryFlags[item.country] || "🌍"
      const typeBadge = `<span class="type-badge type-${item.type}">${item.type.toUpperCase()}</span>`
      const revenue = item.revenue ? `<span class="revenue">$${Number.parseFloat(item.revenue).toFixed(2)}</span>` : "-"

      return `
            <tr>
                <td>${formatDateTime(item.timestamp)}</td>
                <td>${typeBadge}</td>
                <td><span class="country-flag">${flag}</span>${item.country}</td>
                <td>${item.click_id || "-"}</td>
                <td>${item.campaign_id || "-"}</td>
                <td>${revenue}</td>
                <td>${item.ip || "-"}</td>
            </tr>
        `
    })
    .join("")
}

function formatDateTime(timestamp) {
  const date = new Date(timestamp)
  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }
  return date.toLocaleDateString("id-ID", options)
}

function copyPostbackUrl() {
  const urlText = document.getElementById("postbackUrl").textContent
  navigator.clipboard
    .writeText(urlText)
    .then(() => {
      alert("✅ Postback URL berhasil dicopy!")
    })
    .catch((err) => {
      console.error("Error copying:", err)
    })
}

function exportToCSV() {
  if (filteredData.length === 0) {
    alert("Tidak ada data untuk diekspor")
    return
  }

  const headers = ["Timestamp", "Type", "Country", "Click ID", "Campaign ID", "Revenue", "IP Address"]
  const csvContent = [
    headers.join(","),
    ...filteredData.map((item) =>
      [
        item.timestamp,
        item.type,
        item.country,
        item.click_id || "",
        item.campaign_id || "",
        item.revenue || "0",
        item.ip || "",
      ].join(","),
    ),
  ].join("\n")

  const blob = new Blob([csvContent], { type: "text/csv" })
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `clickdealer_report_${new Date().toISOString().split("T")[0]}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  window.URL.revokeObjectURL(url)
}
