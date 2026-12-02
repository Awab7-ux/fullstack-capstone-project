#!/bin/bash
B=http://localhost:3060
run() { f=$1; shift; { echo "\$ $(printf '%q ' "$@")"; "$@"; echo; } 2>&1 | tee "$f"; }
run mainpage     curl -sS $B/api/gifts
run register     curl -sS -X POST $B/api/auth/register -H "Content-Type: application/json" -d '{"firstName":"Awab","lastName":"Imad","email":"awab.demo@example.com","password":"Test@12345"}'
run login        curl -sS -X POST $B/api/auth/login -H "Content-Type: application/json" -d '{"email":"awab.demo@example.com","password":"Test@12345"}'
run item_detail  curl -sS $B/api/gifts/1
run search_item  curl -sS "$B/api/search?category=Living"
