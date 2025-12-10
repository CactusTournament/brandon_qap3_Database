# ==============================
# CD API Test Script 
# Author: Brandon Maloney
# Date: Winter 2025
# Description:
# Tests all CRUD operations for the CD API.
# ==============================

$baseUrl = "http://localhost:3000/cds"
$headers = @{ "Content-Type" = "application/json" }

# ---------- GET all CDs ----------
Write-Host "`nGET all CDs"
Invoke-RestMethod -Uri $baseUrl -Method Get -Headers $headers

# ---------- GET titles only ----------
Write-Host "`nGET titles only"
Invoke-RestMethod -Uri "$($baseUrl)?fields=title" -Method Get -Headers $headers

# ---------- GET by artist ----------
Write-Host "`nGET by artist: Linkin Park"
Invoke-RestMethod -Uri "$($baseUrl)?artist=Linkin%20Park" -Method Get -Headers $headers

# ---------- GET by genre ----------
Write-Host "`nGET by genre: Pop"
Invoke-RestMethod -Uri "$($baseUrl)?genre=Pop" -Method Get -Headers $headers

# ---------- GET CDs released before 2000 ----------
Write-Host "`nGET released before 2000"
Invoke-RestMethod -Uri "$($baseUrl)?before=2000" -Method Get -Headers $headers

# ---------- POST a new CD ----------
Write-Host "`nPOST a new CD"

$bodyPost = @{
    title = "Test Album"
    artist = "Test Artist"
    genre = "Test Genre"
    year = 2025
} | ConvertTo-Json

$newCD = Invoke-RestMethod -Uri $baseUrl -Method Post -Headers $headers -Body $bodyPost
$newCDId = $newCD._id

Write-Host "Created CD ID: $newCDId"
$newCD

# ---------- PUT (update) the new CD ----------
Write-Host "`nPUT update the new CD"

$bodyPut = @{
    title = "Updated Album"
    artist = "Updated Artist"
    genre = "Updated Genre"
    year = 2026
} | ConvertTo-Json

Invoke-RestMethod -Uri "$baseUrl/$newCDId" -Method Put -Headers $headers -Body $bodyPut

# ---------- DELETE the new CD ----------
Write-Host "`nDELETE the new CD"
Invoke-RestMethod -Uri "$baseUrl/$newCDId" -Method Delete -Headers $headers

# ---------- GET all CDs again to confirm deletion ----------
Write-Host "`nGET all CDs after deletion"
Invoke-RestMethod -Uri $baseUrl -Method Get -Headers $headers
