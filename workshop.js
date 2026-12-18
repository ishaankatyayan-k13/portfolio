window.sendBrief=(data,button,url)=>new Promise((resolve,reject)=>{
 const file=data.get('attachment')?.size?data.get('attachment'):undefined
 const label=button.querySelector('.taffy-content'),xhr=new XMLHttpRequest()
 const progress=n=>button.flow?.('processing',file,n)
 label.textContent=file?.name||'Sending message…'
 progress(0)
 xhr.open('POST',url)
 xhr.timeout=25000
 xhr.responseType='json'
 xhr.upload.onprogress=e=>{if(e.lengthComputable)progress(e.loaded/e.total*100)}
 const fail=()=>{
  button.flow?.('error',file)
  label.textContent=file?'Upload Failed — Retry':'Try again'
  reject(new Error(xhr.response?.error||'Submission was not confirmed. Retry or use Open Gmail below.'))
 }
 xhr.onerror=xhr.ontimeout=xhr.onabort=fail
 xhr.onload=()=>{
  const result=xhr.response
  if(xhr.status!==201||result?.saved!==true||!result.id)return fail()
  progress(100)
  setTimeout(()=>{
   button.flow?.('success',file,100)
   label.textContent=file?'Uploaded Successfully':'Message received ✓'
   resolve(result)
  },matchMedia('(prefers-reduced-motion: reduce)').matches?0:520)
 }
 xhr.send(data)
})
const workshop=(()=>{
 const tools=['Figma','DaVinci Resolve','CapCut','Photoshop','Google AI Studio','Firebase','Lovable','Claude Code']
 const glyphs=["data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzg0Ij48cGF0aCBmaWxsPSIjMGFjZjgzIiBkPSJNNjQgMzg0YzM1LjMyOCAwIDY0LTI4LjY3MiA2NC02NHYtNjRINjRjLTM1LjMyOCAwLTY0IDI4LjY3Mi02NCA2NHMyOC42NzIgNjQgNjQgNjQiLz48cGF0aCBmaWxsPSIjYTI1OWZmIiBkPSJNMCAxOTJjMC0zNS4zMjggMjguNjcyLTY0IDY0LTY0aDY0djEyOEg2NGMtMzUuMzI4IDAtNjQtMjguNjcyLTY0LTY0Ii8+PHBhdGggZmlsbD0iI2YyNGUxZSIgZD0iTTAgNjRDMCAyOC42NzIgMjguNjcyIDAgNjQgMGg2NHYxMjhINjRDMjguNjcyIDEyOCAwIDk5LjMyOCAwIDY0Ii8+PHBhdGggZmlsbD0iI2ZmNzI2MiIgZD0iTTEyOCAwaDY0YzM1LjMyOCAwIDY0IDI4LjY3MiA2NCA2NHMtMjguNjcyIDY0LTY0IDY0aC02NHoiLz48cGF0aCBmaWxsPSIjMWFiY2ZlIiBkPSJNMjU2IDE5MmMwIDM1LjMyOC0yOC42NzIgNjQtNjQgNjRzLTY0LTI4LjY3Mi02NC02NHMyOC42NzItNjQgNjQtNjRzNjQgMjguNjcyIDY0IDY0Ii8+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzE5MjMyYiIgZD0iTTE3LjYyMSAwTDUuOTc3LjAwNGMtMS4zNyAwLTIuNzU2LjM0NS0zLjc2MiAxLjExYTQuOSA0LjkgMCAwIDAtMS42MSAyLjAwM0MuMjMzIDMuOTMgMCA1LjAyIDAgNS45NTFsLjAxMiAxMi4yYy4wMDIgMS42MDQuNDc5IDMuMDU3IDEuNDYxIDQuMTEyYy45ODQgMS4wNTYgMi40NjIgMS42ODMgNC4zMzEgMS42OTFMMTYuODU2IDI0YzEuMjYuMDA1IDMuMDk1LS4wMzYgNC4zMDMtLjcxNGMxLjA3NS0uNjA1IDIuMDI1LTEuNTU2IDIuNDk3LTIuOTg0Yy4yNzgtLjg0LjM0NS0yLjA4NC4zNDQtMy4xNDdsLS4wMjEtMTEuMTNjLS4wMDItLjg4OC0uMTUtMi4wMjMtLjU0Ny0yLjkzNGMtLjQyNS0uOTc2LTEuMTgxLTEuODE1LTIuMzIyLTIuNDI1QzIwLjM1My4yNiAxOS4xMjMgMCAxNy42MjIgMHptMCAuOTNjMS4zNzggMCAyLjUzOC4yOTUgMy4wNC41NjVjLjk3Ny41MjMgMS41NDQgMS4xNjYgMS44ODkgMS45NmMuMzE1LjcyMS40NyAxLjc5My40NzMgMi41NzJsLjAxOCAxMS4xM2MuMDAyIDEuMDEzLS4wOTcgMi4yNTctLjI5OCAyLjg2Yy0uMzk2IDEuMjAyLTEuMTQ2IDEuOTQ2LTIuMDYzIDIuNDYyYy0uODE0LjQ1Ny0yLjYxMi41OTMtMy44Mi41ODhsLTExLjA1LS4wNDRjLTEuNjU3LS4wMDctMi44MzItLjUzNC0zLjYyNi0xLjM4NmMtLjc5Mi0uODUxLTEuMjEyLTIuMDYtMS4yMTItMy40ODVMLjk5OSA1Ljk1YzAtLjgyOS4xOTYtMS44MjcuNDc0LTIuNDM3Yy4zNDUtLjc1Ny43NS0xLjIwNyAxLjM2NS0xLjY3NEMzLjU4NSAxLjI3IDQuODY4Ljk3IDYuMDguOTd6bS01LjY2IDMuNDIzYy0xLjk3Ni4wODktMy4yMDQgMS42NTgtMy4yMTQgMy4yOWMuMDE5IDEuNDQzIDEuNjM1IDMuNDgxIDIuODg0IDQuNTNjLjEyLjA5OS4xNTQuMTA5LjMzLjE4Yy4wNjIuMDI1LjE5OC0uMDQ3LjMyNy0uMTM1Yy4zNi0uMjQ1Ljk5My0uOTQ3IDEuNjQ4LTEuNzM4YTcuNyA3LjcgMCAwIDAgMS4wMzEtMS42ODNjLjQwOS0uODkuMjYxLTEuNTk5LjIzNS0xLjg4OGE0IDQgMCAwIDAtLjk5LTEuNjkyYTMuMzYgMy4zNiAwIDAgMC0yLjI1MS0uODY0bTQuMTcyIDcuOTIyYTEwLjIgMTAuMiAwIDAgMC0zLjI0NC42MWMtLjE1LjA1OC0uMjYuMS0uMzc0LjE3Yy0uMDU3LjAzNi0uMTEuMTM1LS4xMDUuMjkyYy4wMTcuNDMzLjI5IDEuMjc4LjYyNCAyLjI3Yy4zODQgMS4xMzUgMS4wNjYgMi4yNyAxLjg0NCAyLjc0YTMuMjMgMy4yMyAwIDAgMCAyLjUzLjM0MmMuODMyLS4yNDMgMS41OTUtLjg2OCAxLjk2Mi0xLjU0NmMuOTg2LTEuODE4LjE5LTMuNTQ4LTEuMTIxLTQuNDE3Yy0uNDQ3LS4yOTYtMS4xMzMtLjQ0NS0xLjg5LS40NnptLTguNDMyLjAzOGE2IDYgMCAwIDAtLjc1Mi4wNDdjLS41OTYuMDc4LS45MzIuMjczLTEuMjkuNTFhMy4xOCAzLjE4IDAgMCAwLTEuMzY1IDEuOTc5Yy0uMDc1LjU1Mi0uMDg2IDEuMDUzLjAzMyAxLjUwN2MuNDMzIDEuMzg5IDEuMzI2IDIuMjIyIDIuODQ3IDIuNDUyYy42MzYuMDI4IDEuMzctLjA2MyAxLjk5LS40NWMxLjI2OS0uNzgyIDIuMDgtMy4xNyAyLjQxMi00Ljc0MmMuMDUzLS4xNzYuMDM1LS4zNTctLjAxMy0uNDJjLS4wMDUtLjA2Ny0uMDQ0LS4xMTMtLjE5LS4xODNjLS4zOTgtLjE5Mi0xLjMyLS40MTctMi4zNzUtLjZhNy43IDcuNyAwIDAgMC0xLjI5Ny0uMSIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiI+PHBhdGggc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBmaWxsPSJub25lIiBkPSJNMzAgMyA0IDIwVjI1SDI4VjIwTDQgNkgyOFYxMUwzMCAxME00IDZWMTFMMzAgMjlNNCAxMUgxOU0xMyAyMEgyOCIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjUwIj48cmVjdCB3aWR0aD0iMjU2IiBoZWlnaHQ9IjI0OS42IiBmaWxsPSIjMDAxZTM2IiByeD0iNDIuNSIvPjxwYXRoIGZpbGw9IiMzMWE4ZmYiIGQ9Ik01Ny42NDQgMTc1LjAzNVY2NS4yOTdxMC0xLjIwMSAxLjAzMS0xLjIwMmwxLjA4Ny0uMDAzbDEuODU4LS4wMmwyLjU4Mi0uMDUxbDguNjUtLjE4M2w5LjI3NS0uMTcycTQuODkzLS4wODUgOS43MDItLjA4NnExMy4wNSAwIDIxLjk4MiAzLjI2M2EzOC4xIDM4LjEgMCAwIDEgMTQuMzQgOC43NThhMzMuNiAzMy42IDAgMCAxIDcuODE0IDEyLjEwOGE0MC4yIDQwLjIgMCAwIDEgMi40MDUgMTMuODI0cTAgMTMuNzQxLTYuMzU1IDIyLjY2OWEzNS45IDM1LjkgMCAwIDEtMTYuNiAxMi43NTZsLS41NzMuMjFjLTYuOTczIDIuNjAxLTE0LjY5NSAzLjU0MS0yMy4xNjQgMy42bC0xLjMxNi4wMDRsLTEuOTUzLS4wMWwtLjk4NS0uMDE0bC0xLjA5OC0uMDI2bC0uNjYyLS4wMjZsLS40MDItLjAyMWwtLjk4OS0uMDM2bC0xLjIwOS0uMDI1bC0xLjgyLS4wMTNsLS40MDUtLjAwMXYzNC4yNjNhMS4zNjYgMS4zNjYgMCAwIDEtMS41NDYgMS41NDZINTguODQ3cS0xLjIwNC4wMDEtMS4yMDMtMS4zNzRNODAuODQgODQuNzAzdjM1Ljc5MnEyLjIzLjE3MyA0LjEyLjE3Mmg1LjY2OGE0MC4zIDQwLjMgMCAwIDAgMTEuNTMzLTEuNzI3bC43NDYtLjIzM2ExOC41IDE4LjUgMCAwIDAgOC43NTktNS42NjhxMy4yMjgtMy44MDcgMy4zNDQtMTAuNDkybC4wMDUtLjQ5OWMuMDktMy4zMjItLjc3NC02LjYtMi40OTEtOS40NDVhMTYgMTYgMCAwIDAtNy40Ny02LjA5N2EzMS44IDMxLjggMCAwIDAtMTIuNTM3LTIuMTQ2bC0yLjE3OC4wMDZsLTEuMzc0LjAxMmwtMS4zMTEuMDE3bC0xLjg1LjAzNmwtMS4zNS4wMzhsLS43MDEuMDI2bC0uOTM3LjA0NGwtLjc5OC4wNDlsLS40NTUuMDM2bC0uMzkzLjAzOGwtLjE3My4wMnptMTIzLjkzIDI5LjI4NGE0MC4yIDQwLjIgMCAwIDAtOS40NTgtMy40NDJsLS43Ni0uMTY0YTU0LjMgNTQuMyAwIDAgMC0xMS4wMDktMS4zNjNsLS45MjYtLjAxMWEyMi4yIDIyLjIgMCAwIDAtNi40NC43NzNhNS44IDUuOCAwIDAgMC0zLjM1IDIuMTQ2YTUuNCA1LjQgMCAwIDAtLjg1OCAyLjkyYTQuNTYgNC41NiAwIDAgMCAxLjAzIDIuNzQ3YTExLjcgMTEuNyAwIDAgMCAzLjIzNSAyLjYzN2wuMzcyLjE5N2E3MiA3MiAwIDAgMCA3LjU1NiAzLjUyYTc1IDc1IDAgMCAxIDE2LjQgNy44MTRhMjQuOTQgMjQuOTQgMCAwIDEgOC40MTYgOC44NDVhMjMuNiAyMy42IDAgMCAxIDIuNDkgMTAuOTlhMjQuNyAyNC43IDAgMCAxLTQuMTIyIDE0LjE2OWEyNy4xIDI3LjEgMCAwIDEtMTEuOTM2IDkuNTNxLTcuNTU2IDMuMzItMTguNTU3IDMuNDMybC0uNzYyLjAwNGE3MCA3MCAwIDAgMS0xMy41NTYtMS4xODhsLS45NTYtLjE4NmE0Ni4zIDQ2LjMgMCAwIDEtMTAuOTA1LTMuNDM1YTIuMjIgMi4yMiAwIDAgMS0xLjIwMi0xLjg5di0xOC43MThhMS4wMSAxLjAxIDAgMCAxIC40My0uOTQ1YS44My44MyAwIDAgMSAuOTQ0LjA4NmE0NS45IDQ1LjkgMCAwIDAgMTMuMjIzIDUuMjM4YTU0LjUgNTQuNSAwIDAgMCAxMi41MzcgMS42MzJxNi4wMDkgMCA4Ljg0NC0xLjU0NmE0Ljg2IDQuODYgMCAwIDAgMi44MzQtNC40NjVxMC0yLjIzLTIuNTc2LTQuMjkzcS0xLjA4LS44NjQtMy4wOTctMS44OGwtLjY0My0uMzE2bC0uNjg2LS4zMjNsLS4zNi0uMTY0bC0uNzU0LS4zMzRsLS4zOTMtLjE3bC0uODItLjM0NGwtLjQyNy0uMTc1bC0uODg2LS4zNTVsLS40Ni0uMThsLS45NTMtLjM2N2wtLjk5Ny0uMzczYTYzIDYzIDAgMCAxLTE1LjE5OS03LjcyOGEyNi4yIDI2LjIgMCAwIDEtOC4wNzEtOS4wMTZhMjMuNyAyMy43IDAgMCAxLTIuNDktMTAuOTA1YTI0LjYgMjQuNiAwIDAgMSAzLjYwNi0xMi44OGMyLjctNC4yNyA2LjU3Ni03LjY3IDExLjE2My05Ljc4OHE3LjU1NS0zLjc3NiAxOC44OS0zLjc3OWE4My42IDgzLjYgMCAwIDEgMTMuMjI0Ljk0NWEzNC43IDM0LjcgMCAwIDEgOS4yMDYgMi40OWMuNDczLjEzNi44NTQuNDg1IDEuMDMuOTQ1Yy4xMTcuNDE5LjE3NC44NTIuMTcyIDEuMjg4djE3LjM0NWMuMDI1LjQxLS4xNzIuODAzLS41MTUgMS4wM2ExLjY2IDEuNjYgMCAwIDEtMS40NzggMCIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMTkyMzJiIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGhlaWdodD0iMWVtIiBzdHlsZT0iZmxleDpub25lO2xpbmUtaGVpZ2h0OjEiIHZpZXdCb3g9IjAgMCAyNCAyNCIgd2lkdGg9IjFlbSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU+R29vZ2xlIEFJIFN0dWRpbzwvdGl0bGU+PHBhdGggZD0iTTkuOTIxIDQuMTk2SDYuMzI4QTIuNzA1IDIuNzA1IDAgMDAzLjYyMyA2Ljl2MTEuMzYyYTIuNzA1IDIuNzA1IDAgMDAyLjcwNSAyLjcwNWgxMS4zNjNhMi43MDUgMi43MDUgMCAwMDIuNzA1LTIuNzA1di00Ljc1NmwxLjYyMy0xLjExM3Y1Ljg3YTQuMzI5IDQuMzI5IDAgMDEtNC4zMjggNC4zMjhINi4zMjhBNC4zMjkgNC4zMjkgMCAwMTIgMTguMjYzVjYuOTAxYTQuMzI4IDQuMzI4IDAgMDE0LjMyOC00LjMyOWg0LjU0NWwtLjk1MiAxLjYyNHoiPjwvcGF0aD48cGF0aCBkPSJNMTcuODIgMGMuMTQ1IDAgLjI2OC4xMDQuMjk5LjI0NmE3IDcgMCAwMDEuOSAzLjQ4NCA3IDcgMCAwMDMuNDg1IDEuOTAxYy4xNDIuMDMxLjI0Ni4xNTQuMjQ2LjNhLjMwOC4zMDggMCAwMS0uMjQ2LjI5OEE3IDcgMCAwMDIwLjAyIDguMTNhNyA3IDAgMDAtMS45MTIgMy41MzUuMjk3LjI5NyAwIDAxLS4yODguMjM4LjI5Ny4yOTcgMCAwMS0uMjg4LS4yMzhBNyA3IDAgMDAxNS42MiA4LjEzYTcgNyAwIDAwLTMuNTM1LTEuOTEyLjI5Ny4yOTcgMCAwMS0uMjM4LS4yODhjMC0uMTQuMS0uMjYuMjM4LS4yODhBNyA3IDAgMDAxNS42MiAzLjczIDcuMDAxIDcuMDAxIDAgMDAxNy41MjEuMjQ2LjMwOC4zMDggMCAwMTE3LjgyIDB6Ij48L3BhdGg+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMzIyIj48cGF0aCBmaWxsPSIjZmY5MTAwIiBkPSJNODAuMTggMzEyLjI5NWMxMy40NTUgNS40MTQgMjguMDUgOC42MjggNDMuMzc2IDkuMTYzYTEyNy41IDEyNy41IDAgMCAwIDU4LjA5OC0xMS43MWMtMjEuMTQ1LTguMzA3LTQwLjI5NC0yMC40NTUtNTYuNjM4LTM1LjU2Yy0xMC41OTQgMTYuOTYzLTI2LjI2MyAzMC4zNi00NC44MzUgMzguMTA3Ii8+PHBhdGggZmlsbD0iI2ZmYzQwMCIgZD0iTTEyNS4wMTMgMjc0LjE5M2MtMzcuMzA3LTM0LjUwNC01OS45MzktODQuNDQ0LTU4LjAyNi0xMzkuMjE4Yy4wNjItMS43OC4xNTYtMy41NTcuMjY2LTUuMzM0YTk2LjYzIDk2LjYzIDAgMCAwLTUwLjQ1Ni41MjhDNi44MzggMTQ3LjYxNC44MjggMTY3LjYzLjA3OSAxODkuMDY5Qy0xLjg1MyAyNDQuNDAzIDMxLjYzMiAyOTIuNzUgODAuMTc4IDMxMi4zYzE4LjU3Mi03Ljc0NyAzNC4yNC0yMS4xMyA0NC44MzUtMzguMTA3Ii8+PHBhdGggZmlsbD0iI2ZmOTEwMCIgZD0iTTEyNS4wMTUgMjc0LjE5MWM4LjY3NC0xMy44OCAxMy45MzMtMzAuMTU0IDE0LjU0NS00Ny42ODdjMS42MS00Ni4xMi0yOS4zOTQtODUuNzk0LTcyLjMwNi05Ni44NjVjLS4xMSAxLjc3Ny0uMjAzIDMuNTU1LS4yNjUgNS4zMzRjLTEuOTEzIDU0Ljc3NSAyMC43MTkgMTA0LjcxNCA1OC4wMjYgMTM5LjIxOCIvPjxwYXRoIGZpbGw9IiNkZDJjMDAiIGQ9Ik0xMzQuNzYxIDBjLTI0LjQ0IDE5LjU4LTQzLjczOCA0NS4zOTYtNTUuNDE0IDc1LjEzNmExODAuNSAxODAuNSAwIDAgMC0xMi4xMTMgNTQuNTE1YzQyLjkxMiAxMS4wNyA3My45MTcgNTAuNzQ1IDcyLjMwNiA5Ni44NjVjLS42MTIgMTcuNTMyLTUuODg3IDMzLjc5LTE0LjU0NSA0Ny42ODdhMTgwLjcgMTgwLjcgMCAwIDAgNTYuNjM3IDM1LjU2YzQyLjQ0MS0xOS42MTggNzIuNTUzLTYxLjgzMyA3NC4yOTctMTExLjc2NGMxLjEyOS0zMi4zNTEtMTEuMy02MS4xODQtMjguODY0LTg1LjUyMUMyMDguNTE3IDg2LjczOCAxMzQuNzYgMCAxMzQuNzYgMCIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyBoZWlnaHQ9IjFlbSIgc3R5bGU9ImZsZXg6bm9uZTtsaW5lLWhlaWdodDoxIiB2aWV3Qm94PSIwIDAgMjQgMjQiIHdpZHRoPSIxZW0iIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHRpdGxlPkxvdmFibGU8L3RpdGxlPjxwYXRoIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTcuMDgyIDBjMy45MSAwIDcuMDgxIDMuMTc5IDcuMDgxIDcuMXYyLjdoMi4zNTdjMy45MSAwIDcuMDgyIDMuMTc4IDcuMDgyIDcuMSAwIDMuOTIzLTMuMTcgNy4xLTcuMDgyIDcuMUgwVjcuMUMwIDMuMTggMy4xNyAwIDcuMDgyIDB6IiBmaWxsPSJ1cmwoI2xvYmUtaWNvbnMtbG92YWJsZS1fUl8wXykiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PC9wYXRoPjxkZWZzPjxyYWRpYWxHcmFkaWVudCBjeD0iMCIgY3k9IjAiIGdyYWRpZW50VHJhbnNmb3JtPSJtYXRyaXgoLTEgMjIuNDk5OTkgLTMwLjQ1Mzk0IC0xLjM1MzUgMTQgMykiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIiBpZD0ibG9iZS1pY29ucy1sb3ZhYmxlLV9SXzBfIiByPSIxIj48c3RvcCBvZmZzZXQ9Ii4yNSIgc3RvcC1jb2xvcj0iI0ZFN0IwMiI+PC9zdG9wPjxzdG9wIG9mZnNldD0iLjQzMyIgc3RvcC1jb2xvcj0iI0ZFNDIzMCI+PC9zdG9wPjxzdG9wIG9mZnNldD0iLjU0OCIgc3RvcC1jb2xvcj0iI0ZFNTI5QSI+PC9zdG9wPjxzdG9wIG9mZnNldD0iLjY1NCIgc3RvcC1jb2xvcj0iI0RENjdFRSI+PC9zdG9wPjxzdG9wIG9mZnNldD0iLjk1IiBzdG9wLWNvbG9yPSIjNEI3M0ZGIj48L3N0b3A+PC9yYWRpYWxHcmFkaWVudD48L2RlZnM+PC9zdmc+","data:image/svg+xml;base64,PHN2ZyBoZWlnaHQ9IjFlbSIgc3R5bGU9ImZsZXg6bm9uZTtsaW5lLWhlaWdodDoxIiB2aWV3Qm94PSIwIDAgMjQgMjQiIHdpZHRoPSIxZW0iIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHRpdGxlPkNsYXVkZSBDb2RlPC90aXRsZT48cGF0aCBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0yMC45OTggMTAuOTQ5SDI0djMuMTAyaC0zdjMuMDI4aC0xLjQ4N1YyMEgxOHYtMi45MjFoLTEuNDg3VjIwSDE1di0yLjkyMUg5VjIwSDcuNDg4di0yLjkyMUg2VjIwSDQuNDg3di0yLjkyMUgzVjE0LjA1SDBWMTAuOTVoM1Y1aDE3Ljk5OHY1Ljk0OXpNNiAxMC45NDloMS40ODhWOC4xMDJINnYyLjg0N3ptMTAuNTEgMEgxOFY4LjEwMmgtMS40OXYyLjg0N3oiIGZpbGw9IiNEOTc3NTciIGZpbGwtcnVsZT0iZXZlbm9kZCI+PC9wYXRoPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTYgMjA4Ij48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMTAwLjQzIDExNS4xOTVjLjkzMS0xNi42MDYgOS4wNjItMzEuMjM1IDIxLjMzLTQxLjYwNmMxMi4wMy0xMC4xODYgMjguMjIyLTE2LjQxMiA0NS44OS0xNi40MTJjMTcuNjUgMCAzMy44NDMgNi4yMjYgNDUuODgyIDE2LjQxMmMxMi4yNTggMTAuMzcgMjAuMzkgMjUgMjEuMzMgNDEuNTg4Yy45MyAxNy4wNjItNS45MjggMzIuOTEyLTE3Ljk1OCA0NC42NjFjLTEyLjI2NyAxMS45NTEtMjkuNzE2IDE5LjQ1LTQ5LjI1NCAxOS40NXMtMzcuMDIxLTcuNDk5LTQ5LjI4LTE5LjQ1Yy0xMi4wMzktMTEuNzUtMTguODgtMjcuNi0xNy45NC00NC42NDMiLz48cGF0aCBmaWxsPSIjMjY1Nzg3IiBkPSJNMTMzLjE2OCAxMTYuNjc2Yy40NzctOC41MiA0LjY1LTE2LjAyNyAxMC45NDQtMjEuMzQ4YzYuMTczLTUuMjI2IDE0LjQ4MS04LjQyMSAyMy41NDctOC40MjFjOS4wNTYgMCAxNy4zNjUgMy4xOTUgMjMuNTQyIDguNDIxYzYuMjkgNS4zMjEgMTAuNDYyIDEyLjgyOCAxMC45NDQgMjEuMzRjLjQ3OCA4Ljc1NC0zLjA0IDE2Ljg4Ny05LjIxNCAyMi45MTVjLTYuMjk0IDYuMTMyLTE1LjI0NyA5Ljk4LTI1LjI3MiA5Ljk4cy0xOC45OTYtMy44NDgtMjUuMjg2LTkuOThjLTYuMTc3LTYuMDI4LTkuNjg3LTE0LjE2MS05LjIwNS0yMi45MDciLz48cGF0aCBmaWxsPSIjZWE3NjAwIiBkPSJNNzguNDEgMTM0LjE4Yy4wNiAzLjM0IDEuMTI1IDkuODM0IDIuNzI0IDE0LjkwNGMzLjM1OSAxMC43MzMgOS4wNTcgMjAuNjYzIDE2Ljk4NiAyOS40MTNjOC4xMzcgOC45OTUgMTguMTU2IDE2LjIyIDI5LjczIDIxLjM0OWMxMi4xNjQgNS4zODcgMjUuMzQ0IDguMTMyIDM5LjAzNCA4LjExYzEzLjY2OC0uMDE5IDI2Ljg0OS0yLjgxOCAzOS4wMTMtOC4yNDZjMTEuNTczLTUuMTc5IDIxLjU4My0xMi40MzUgMjkuNzA3LTIxLjQzNGM3LjkyNC04Ljc4NyAxMy42MTMtMTguNzM0IDE2Ljk4Mi0yOS40NjdjMS42OTMtNS40MjMgMi43NjMtMTAuOTI3IDMuMTkyLTE2LjQ1YTc1IDc1IDAgMCAwLS41MjgtMTYuMzM2Yy0xLjUwOC0xMC42MTEtNS4xOC0yMC41NjctMTAuODMzLTI5LjY0M2MtNS4xNy04LjM0LTExLjgzNC0xNS42NDEtMTkuNzU5LTIxLjc4N2wuMDE4LS4wMTNsLTc5Ljk3LTYxLjQwNWMtLjA3My0uMDU0LS4xMzItLjExMi0uMjA5LS4xNjJjLTUuMjQ2LTQuMDI4LTE0LjA3LTQuMDE0LTE5Ljg0LjAyMmMtNS44MzQgNC4wODItNi41MDIgMTAuODMzLTEuMzEgMTUuMDlsLS4wMjIuMDIzbDMzLjM1NSAyNy4xMjRsLTEwMS42NjMuMTA4aC0uMTM2Yy04LjQwMy4wMS0xNi40OCA1LjUyMy0xOC4wOCAxMi40OWMtMS42NDMgNy4wOTggNC4wNjUgMTIuOTg2IDEyLjgwMiAxMy4wMThsLS4wMTQuMDMxbDUxLjUzLS4xTDkuMTY3IDE0MS40Yy0uMTE3LjA4Ni0uMjQ0LjE3Ni0uMzUyLjI2MmMtOC42NzQgNi42NDItMTEuNDc4IDE3LjY4Ny02LjAxNSAyNC42NzZjNS41NDUgNy4xMDggMTcuMzM1IDcuMTIxIDI2LjA5OS4wNDFsNTAuMTg0LTQxLjA3MXMtLjczMiA1LjU0NC0uNjczIDguODcybTEyOC45NTUgMTguNTY2Yy0xMC4zNCAxMC41MzUtMjQuODE3IDE2LjUwOC00MC40OCAxNi41NGMtMTUuNjg3LjAyNy0zMC4xNjMtNS44OTMtNDAuNTAzLTE2LjQwOWMtNS4wNTMtNS4xMjUtOC43NjQtMTEuMDIyLTExLjA1NC0xNy4zMDNhNDQuOSA0NC45IDAgMCAxLTIuNTM3LTE5LjMzNGMuNTQ2LTYuNDYyIDIuNDctMTIuNjI1IDUuNTQtMTguMjAyYzMuMDE2LTUuNDgxIDcuMTctMTAuNDM1IDEyLjMtMTQuNjI1YzEwLjA1LTguMTkgMjIuODQ3LTEyLjYyNSAzNi4yMy0xMi42NDNjMTMuMzk4LS4wMTggMjYuMTg1IDQuMzc2IDM2LjI0NiAxMi41NGM1LjEyIDQuMTcxIDkuMjcgOS4xMDcgMTIuMjg2IDE0LjU4YTQ1LjcgNDUuNyAwIDAgMSA1LjU2MyAxOC4xOTJhNDUgNDUgMCAwIDEtMi41NDcgMTkuMzJjLTIuMjk0IDYuMy01Ljk5MiAxMi4xOTctMTEuMDQ0IDE3LjM0NCIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiI+PHBhdGggc3Ryb2tlPSJibGFjayIgc3Ryb2tlLXdpZHRoPSIzIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBmaWxsPSJub25lIiBkPSJNMzAgMyA0IDIwVjI1SDI4VjIwTDQgNkgyOFYxMUwzMCAxME00IDZWMTFMMzAgMjlNNCAxMUgxOU0xMyAyMEgyOCIvPjwvc3ZnPg==","data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzE5MjMyYiIgZD0iTTE3LjYyMSAwTDUuOTc3LjAwNGMtMS4zNyAwLTIuNzU2LjM0NS0zLjc2MiAxLjExYTQuOSA0LjkgMCAwIDAtMS42MSAyLjAwM0MuMjMzIDMuOTMgMCA1LjAyIDAgNS45NTFsLjAxMiAxMi4yYy4wMDIgMS42MDQuNDc5IDMuMDU3IDEuNDYxIDQuMTEyYy45ODQgMS4wNTYgMi40NjIgMS42ODMgNC4zMzEgMS42OTFMMTYuODU2IDI0YzEuMjYuMDA1IDMuMDk1LS4wMzYgNC4zMDMtLjcxNGMxLjA3NS0uNjA1IDIuMDI1LTEuNTU2IDIuNDk3LTIuOTg0Yy4yNzgtLjg0LjM0NS0yLjA4NC4zNDQtMy4xNDdsLS4wMjEtMTEuMTNjLS4wMDItLjg4OC0uMTUtMi4wMjMtLjU0Ny0yLjkzNGMtLjQyNS0uOTc2LTEuMTgxLTEuODE1LTIuMzIyLTIuNDI1QzIwLjM1My4yNiAxOS4xMjMgMCAxNy42MjIgMHptMCAuOTNjMS4zNzggMCAyLjUzOC4yOTUgMy4wNC41NjVjLjk3Ny41MjMgMS41NDQgMS4xNjYgMS44ODkgMS45NmMuMzE1LjcyMS40NyAxLjc5My40NzMgMi41NzJsLjAxOCAxMS4xM2MuMDAyIDEuMDEzLS4wOTcgMi4yNTctLjI5OCAyLjg2Yy0uMzk2IDEuMjAyLTEuMTQ2IDEuOTQ2LTIuMDYzIDIuNDYyYy0uODE0LjQ1Ny0yLjYxMi41OTMtMy44Mi41ODhsLTExLjA1LS4wNDRjLTEuNjU3LS4wMDctMi44MzItLjUzNC0zLjYyNi0xLjM4NmMtLjc5Mi0uODUxLTEuMjEyLTIuMDYtMS4yMTItMy40ODVMLjk5OSA1Ljk1YzAtLjgyOS4xOTYtMS44MjcuNDc0LTIuNDM3Yy4zNDUtLjc1Ny43NS0xLjIwNyAxLjM2NS0xLjY3NEMzLjU4NSAxLjI3IDQuODY4Ljk3IDYuMDguOTd6bS01LjY2IDMuNDIzYy0xLjk3Ni4wODktMy4yMDQgMS42NTgtMy4yMTQgMy4yOWMuMDE5IDEuNDQzIDEuNjM1IDMuNDgxIDIuODg0IDQuNTNjLjEyLjA5OS4xNTQuMTA5LjMzLjE4Yy4wNjIuMDI1LjE5OC0uMDQ3LjMyNy0uMTM1Yy4zNi0uMjQ1Ljk5My0uOTQ3IDEuNjQ4LTEuNzM4YTcuNyA3LjcgMCAwIDAgMS4wMzEtMS42ODNjLjQwOS0uODkuMjYxLTEuNTk5LjIzNS0xLjg4OGE0IDQgMCAwIDAtLjk5LTEuNjkyYTMuMzYgMy4zNiAwIDAgMC0yLjI1MS0uODY0bTQuMTcyIDcuOTIyYTEwLjIgMTAuMiAwIDAgMC0zLjI0NC42MWMtLjE1LjA1OC0uMjYuMS0uMzc0LjE3Yy0uMDU3LjAzNi0uMTEuMTM1LS4xMDUuMjkyYy4wMTcuNDMzLjI5IDEuMjc4LjYyNCAyLjI3Yy4zODQgMS4xMzUgMS4wNjYgMi4yNyAxLjg0NCAyLjc0YTMuMjMgMy4yMyAwIDAgMCAyLjUzLjM0MmMuODMyLS4yNDMgMS41OTUtLjg2OCAxLjk2Mi0xLjU0NmMuOTg2LTEuODE4LjE5LTMuNTQ4LTEuMTIxLTQuNDE3Yy0uNDQ3LS4yOTYtMS4xMzMtLjQ0NS0xLjg5LS40NnptLTguNDMyLjAzOGE2IDYgMCAwIDAtLjc1Mi4wNDdjLS41OTYuMDc4LS45MzIuMjczLTEuMjkuNTFhMy4xOCAzLjE4IDAgMCAwLTEuMzY1IDEuOTc5Yy0uMDc1LjU1Mi0uMDg2IDEuMDUzLjAzMyAxLjUwN2MuNDMzIDEuMzg5IDEuMzI2IDIuMjIyIDIuODQ3IDIuNDUyYy42MzYuMDI4IDEuMzctLjA2MyAxLjk5LS40NWMxLjI2OS0uNzgyIDIuMDgtMy4xNyAyLjQxMi00Ljc0MmMuMDUzLS4xNzYuMDM1LS4zNTctLjAxMy0uNDJjLS4wMDUtLjA2Ny0uMDQ0LS4xMTMtLjE5LS4xODNjLS4zOTgtLjE5Mi0xLjMyLS40MTctMi4zNzUtLjZhNy43IDcuNyAwIDAgMC0xLjI5Ny0uMSIvPjwvc3ZnPg=="]
 const mark=i=>'<img src="'+glyphs[i]+'" alt="">'
 const vents='<span class="vents">'+ '<i></i>'.repeat(4)+'</span>'
 const apps=['Finder','Blender','CapCut','Resolve']
 const icon=i=>i?mark(i+7):'<svg viewBox="0 0 32 32" aria-hidden="true">'+'<rect width="32" height="32" rx="6" fill="#62bfff"/><path fill="#f6f7ff" d="M18 0H28Q32 0 32 6V26Q32 32 26 32H18L14 18H10Z"/><path d="M8 10v4m15-4v4M6 21q10 6 20 0" fill="none" stroke="#112a47" stroke-width="2"/>'+'</svg>'
 const sample=`<video muted loop playsinline preload="metadata" src="assets/edusync-demo.mp4" aria-label="EduSync sample"></video>`
 const play=`<button data-play>Play</button><input aria-label="Clip playhead" type="range" min="0" max="100" step=".01" value="0"><output>0:00</output>`
 const views=[
  `<div class="files">${['Knot.blend','EduSync · Title','EduSync · Grade'].map((f,i)=>`<button data-app="${i+1}">${icon(i+1)}${f}</button>`).join('')}</div>`,
  `<div class="model"><canvas width="640" height="280" aria-label="Torus knot model"></canvas></div><div><button data-wire>Wireframe</button><input type="range" min="0" max="360" value="0" aria-label="Rotate object"><button data-hold>Hold</button></div>`,
  `<div class="preview">${sample}<strong>EduSync</strong></div><div><button data-title>Remove title</button>${play}</div><div class="tracks"><i>Title</i><b>EduSync.mp4</b></div>`,
  `<div class="preview">${sample}</div><div><button data-grade>Original</button>${play}</div><div class="wheels">${['Exposure','Contrast','Saturation'].map((n,i)=>`<label>${n}<input type="range" min="${i?0:40}" max="190" value="${[106,119,125][i]}"></label>`).join('')}</div>`]
 function html(){return `<div class="workbench">
  <div class="identity"><canvas aria-hidden="true"></canvas><button type="button" aria-label="Freelancer ID, press Enter for portfolio QR code" aria-pressed="false" aria-describedby="card-info"></button><div class="id-links" hidden></div><span id="card-info" hidden>Ishaan Katyayan, @ishaank_13. Freelance Developer. IIT Madras, BS in Data Science. AI Automation &amp; Cybersecurity. Available for Freelance. The ID turns automatically and rests front-facing. Drag to swing. ishaankatyayan108@gmail.com</span></div>
  <div class="locker-space"><div class="cabinet" data-phase="closed">
   <div class="cavity" aria-hidden="true"><div class="bulb"></div><div class="pin"><img src="assets/portrait.jpg" alt="Pixel portrait of Ishaan in a beige cap"><b>@ishaank_13</b></div><em>heyyy i am a freelancer too</em><strong>About Me</strong><p>I turn ideas into Figma prototypes, build apps like EduSync and Sheetless, and cut videos for the web.</p><div class="shelf"><span></span><span></span><span></span><b></b></div></div>
   <button class="door" aria-expanded="false" aria-label="Unlock locker">
    <span class="outer">${vents}<span class="plate">• 013 •</span><span class="lock"><span class="dial"></span><span class="keytag">IK / ACCESS</span></span><span class="seal">✳</span>${vents}</span>
    <span class="inner"><span class="stickers">${tools.map((name,i)=>`<span style="--r:${[-5,4,3,-4,-5,6,4,-4][i]}deg">${mark(i)}${name}</span>`).join('')}</span>${vents}</span>
    <span class="thickness"></span><span class="bolt"></span>
   </button><i class="hinge"></i><i class="hinge lower"></i>
   <span class="object-label">01 / <span>Tap to unlock</span></span>
  </div>
  </div><div class="desk">
   <div class="signature">Ishaan <em>Katyayan</em></div>
   <div class="station">
    <div class="computer"><div class="bezel"><div class="desktop" role="group" aria-label="Studio desktop simulation">
     <div class="menuline"><button data-app="0">✳ <b>Finder</b></button> <span>SIMULATION</span><time></time></div>
     <button class="folder" data-app="0">Projects</button>
     ${apps.map((name,i)=>`<section class="appwin" hidden aria-label="${name} simulation"><div class="handle">${['Close','Minimise','Maximise'].map((v,k)=>`<button aria-label="${v} ${name}" data-control="${k}"></button>`).join('')}${name} <small> / ${['Samples','Object','Edit','Colour'][i]}</small></div>${views[i]}</section>`).join('')}
     <div class="dock">${apps.map((name,i)=>`<button data-app="${i}" aria-label="Open ${name}" title="${name}">${icon(i)}</button>`).join('')}</div>
    </div></div>
    <div class="brandline"><b>✳</b> IK — 01 <span></span><i></i></div></div>
    <div class="keys">${['Blender','CapCut','Resolve','Auto','Expand'].map((name,i)=>`<button ${i<3?'data-app="'+(i+1)+'"':i===3?'data-auto':'data-expand'}>${name}</button>`).join('')}<div aria-hidden="true">${'<i></i>'.repeat(36)}</div></div>
   </div><span class="object-label">02 / Desktop simulation</span>
  </div>
 </div>`}
 function mount(){
  const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const box=$('.cabinet'),door=$('.door')
  let moving=false,isOpen=false
  door.onkeydown=e=>{if(e.repeat&&['Enter',' '].includes(e.key))e.preventDefault()}
  door.onclick=async()=>{
   if(moving)return
   moving=true
   const open=!isOpen
   box.dataset.phase=open?'unlocking':'closing'
   const caption=$('.cabinet .object-label span')
   caption.textContent=open?'Turning dial':'Closing'
   $('.cavity').setAttribute('aria-hidden',!open)
   const animate=async(el,frames,duration)=>{
    const order=open?frames:[...frames].reverse()
    if(!motion.matches){
     const a=el.animate(order,{duration,easing:'cubic-bezier(.45,0,.18,1)',fill:'both'})
     await a.finished.catch(()=>{})
     a.cancel()
    }
    Object.assign(el.style,order.at(-1))
   }
   const dial=()=>animate($('.dial'),[0,410,265,455].map(n=>({transform:'rotate('+n+'deg)'})),1380)
   const bolt=()=>animate($('.bolt'),[{translate:'0px'},{translate:'110%'}],210)
   const swing=()=>{
    box.classList.toggle('lit',open)
    return Promise.all([animate(door,[0,137,133].map((n,i)=>({transform:'rotateY('+n+'deg)',offset:(open?[0,.87,1]:[1,.13,0])[i]})),1250),animate($('.cavity'),[{filter:'brightness(.25)'},{filter:'brightness(1)'}],1250)])
   }
   if(!motion.matches)$('.keytag').animate([0,-35,25,-21,13,-7,3,0].map(n=>({rotate:n+'deg'})),{duration:1780})
   if(open){await dial();caption.textContent='Unlocking';await bolt();caption.textContent='Opening';await swing()}
   else{await swing();caption.textContent='Locking';await bolt();await dial()}
   isOpen=open;moving=false
   box.dataset.phase=open?'open':'closed'
   door.setAttribute('aria-expanded',open)
   door.setAttribute('aria-label',open?'Close locker':'Unlock locker')
   $('.cabinet .object-label span').textContent=open?'Tap door to close':'Tap to unlock'
  }
  const pc=$('.station'),screen=$('.desktop'),windows=all('.appwin'),videos=all('.preview video')
  let active=1,top=3,auto=false,timer,edit,visible=false
  const state={wire:false,hold:motion.matches,angle:0}
  pc.model=state
  function sync(){
   videos.forEach((v,i)=>{
    if(active===i+2&&visible&&!document.hidden&&v.dataset.play==='yes')v.play().catch(()=>{})
    else v.pause()
   })
   state.visible=active===1&&visible&&!document.hidden
  }
  function show(i,restore=true){
   const el=windows[i]
   if(restore){el.hidden=false;el.dataset.running='yes'}
   active=i
   if(el)el.style.zIndex=++top
   all('.keys [data-app]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.app)===i))
   $('.menuline b').textContent=apps[i]||'Studio'
   all('.dock button').forEach((b,k)=>{b.classList.toggle('running',windows[k].dataset.running==='yes');b.setAttribute('aria-pressed',k===active)})
   sync()
  }
  function stop(){
   clearInterval(timer);clearTimeout(edit);auto=false
   $('[data-auto]').setAttribute('aria-pressed','false')
  }
  pc.addEventListener('pointerdown',e=>{
   if(!e.target.closest('[data-auto]'))stop()
   const win=e.target.closest('.appwin')
   if(win)show(windows.indexOf(win))
  })
  pc.addEventListener('keydown',e=>{if(!e.target.closest('[data-auto]'))stop()})
  pc.onfocusin=e=>{const win=e.target.closest('.appwin');if(win)show(windows.indexOf(win))}
  function expand(){
   const wide=pc.classList.toggle('wide')
   $('[data-expand]').textContent=wide?'Return':'Expand'
   document.body.classList.toggle('pc-wide',wide)
   for(const el of document.querySelectorAll('body > :not(main):not(script),main > :not(#hero),.workbench > :not(.desk),#hero > :not(.workbench)'))if(!el.contains(pc)&&!el.matches('style,link')){
    if(wide&&!el.inert){el.inert=true;el.dataset.pcInert=''}
    if(!wide&&el.hasAttribute('data-pc-inert')){el.inert=false;delete el.dataset.pcInert}
   }
   $('[data-expand]').focus({preventScroll:true})
  }
  $('[data-expand]').onclick=expand
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pc.classList.contains('wide'))expand()})
  all('[data-app]').forEach(b=>b.onclick=()=>{stop();show(+b.dataset.app)})
  windows.forEach((win,i)=>{
   const handle=win.querySelector('.handle')
   handle.querySelectorAll('button').forEach((b,k)=>b.onclick=()=>{
    if(k===2){win.classList.toggle('max');return}
    win.hidden=true
    if(k===0){win.dataset.running='';win.removeAttribute('style');win.classList.remove('max')}
    const other=windows.filter(w=>!w.hidden).sort((a,b)=>b.style.zIndex-a.style.zIndex)[0]
    show(windows.indexOf(other),false)
    all('.dock button')[i].focus({preventScroll:true})
   })
   handle.tabIndex=0
   handle.setAttribute('aria-label',apps[i]+' window. Move with arrow keys.')
   handle.onkeydown=e=>{
    if(e.target!==handle||!e.key.startsWith('Arrow')||win.classList.contains('max'))return
    e.preventDefault()
    win.style.left=Math.max(0,Math.min(100*(1-win.offsetWidth/screen.clientWidth),win.offsetLeft/screen.clientWidth*100+(e.key==='ArrowRight'?2:e.key==='ArrowLeft'?-2:0)))+'%'
    win.style.top=Math.max(9,Math.min(14.5,win.offsetTop/screen.clientHeight*100+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0)))+'%'
   }
   handle.onpointerdown=e=>{
    if(e.target.closest('button')||win.classList.contains('max'))return
    handle.setPointerCapture(e.pointerId)
    const x=e.clientX-win.offsetLeft,y=e.clientY-win.offsetTop
    handle.onpointermove=p=>{
     win.style.left=100*Math.max(0,Math.min(screen.clientWidth-win.offsetWidth,p.clientX-x))/screen.clientWidth+'%'
     win.style.top=100*Math.max(screen.clientHeight*.09,Math.min(screen.clientHeight*.845-win.offsetHeight,p.clientY-y))/screen.clientHeight+'%'
    }
    handle.onlostpointercapture=()=>handle.onpointermove=null
   }
  })
  function clock(){$('.menuline time').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}
  clock();setInterval(clock,15000)
  const wire=$('[data-wire]'),hold=$('[data-hold]'),angle=$('.model+div input')
  function model(){wire.textContent=state.wire?'Solid':'Wireframe';hold.textContent=state.hold?'Resume':'Hold'}
  wire.onclick=()=>{state.wire=!state.wire;model()}
  hold.onclick=()=>{state.hold=!state.hold;model()}
  angle.oninput=()=>{state.hold=true;state.angle=+angle.value*Math.PI/180;model()}
  state.slider=angle;model()
  const title=$('[data-title]'),grade=$('[data-grade]'),adjust=all('.wheels input')
  function setTitle(on){$('.preview strong').hidden=$('.tracks i').hidden=!on;title.textContent=on?'Remove title':'Add title'}
  title.onclick=()=>setTitle($('.preview strong').hidden)
  function colour(on){
   videos[1].style.filter=on?`sepia(.29) brightness(${adjust[0].value}%) contrast(${adjust[1].value}%) saturate(${adjust[2].value}%)`:'none'
   grade.textContent=on?'Original':'Graded'
  }
  colour(true)
  grade.onclick=()=>colour(grade.textContent==='Graded')
  adjust.forEach(el=>el.oninput=()=>colour(true))
  videos.forEach((v,i)=>{
   const win=windows[i+2],play=win.querySelector('[data-play]'),seek=play.nextElementSibling
   play.onclick=()=>{v.dataset.play=v.paused?'yes':'';sync()}
   v.onplay=()=>play.textContent='Pause'
   v.onpause=()=>play.textContent='Play'
   v.ontimeupdate=v.onloadedmetadata=()=>{
    const t=v.currentTime
    seek.value=100*t/(v.duration||1)
    win.style.setProperty('--position',seek.value+'%')
    seek.nextElementSibling.textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
   }
   if(v.requestVideoFrameCallback){
    const update=()=>{v.ontimeupdate();v.requestVideoFrameCallback(update)}
    v.requestVideoFrameCallback(update)
   }
   seek.oninput=()=>{if(v.duration)v.currentTime=+seek.value*v.duration/100}
  })
  function demo(i){
   show(i)
   if(i===1){state.hold=motion.matches;state.wire=false;model()}
   if(i===2)setTitle(false)
   if(i===3)colour(false)
   if(i>1){videos[i-2].dataset.play='yes';sync()}
   edit=setTimeout(()=>{if(i===1){state.wire=true;model()}else if(i===2)setTitle(true);else colour(true)},2200)
  }
  function cycle(){stop();auto=true;$('[data-auto]').setAttribute('aria-pressed','true');demo(1);timer=setInterval(()=>{if(visible&&!document.hidden)demo(active%3+1)},6400)}
  $('[data-auto]').onclick=()=>auto?stop():cycle()
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(pc)
  document.addEventListener('visibilitychange',sync)
  motion.onchange=()=>{if(motion.matches){stop();state.hold=true;videos.forEach(v=>v.dataset.play='');model();sync()}}
  // Only desktop preferences are stored. Form data and files stay out of storage.
  const key='ik-desktop-1'
  try{
   const saved=JSON.parse(sessionStorage.getItem(key))
   if(saved){
    state.angle=saved.angle;state.wire=saved.wire;state.hold=motion.matches||saved.hold
    model();setTitle(saved.title)
    adjust.forEach((a,i)=>a.value=saved.adjust[i]);colour(saved.graded)
    videos.forEach((v,i)=>{if(saved.times[i])v.currentTime=saved.times[i]})
    windows.forEach((w,i)=>{
     const data=saved.windows[i];w.hidden=data.hidden;w.dataset.running=data.running
     w.classList.toggle('max',data.max)
     for(const prop of ['left','top'])if(/^\d+(\.\d+)?%$/.test(data[prop]))w.style[prop]=data[prop]
    })
    show(saved.active,false)
   }else show(1)
  }catch{show(1)}
  window.addEventListener('pagehide',()=>{
   try{sessionStorage.setItem(key,JSON.stringify({
    active,wire:state.wire,hold:state.hold,angle:state.angle,title:!$('.preview strong').hidden,
    graded:grade.textContent==='Original',adjust:adjust.map(a=>a.value),times:videos.map(v=>v.currentTime),
    windows:windows.map(w=>({left:w.style.left,top:w.style.top,hidden:w.hidden,running:w.dataset.running||'',max:w.classList.contains('max')}))
   }))}catch{}
  })
 }
 return {html,mount}
})()
