@echo off
curl -s -X POST "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyDv2XYk6fV0pifM6sOS5CJ2EsR2UPx1dkU" ^
-H "Content-Type: application/json" ^
-d "{\"contents\": [{\"parts\":[{\"text\":\"test\"}]}]}"
