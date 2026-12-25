// Pass a Playwright Chromium page showing the unfiltered FileSure directory.
import assert from 'node:assert/strict'
export async function verifyHeaders(p) {
 const client=await p.context().newCDPSession(p)
 const items=[]
 for(const w of [320,360,375,390,430,759,760,768,820,940,941,1024,1280,1366,1440,1920]){
  await p.setViewportSize({width:w,height:844})
  const {nodes}=await client.send('Accessibility.getFullAXTree')
  const role=r=>nodes.filter(n=>n.role.value===r)
  const headers=role('columnheader').map(n=>n.name.value)
  const cellCount=role('cell').length/role('rowheader').length+1
  const amount=role('cell').map(n=>n.name.value).find(v=>v?.includes('\u20b9'))
  const hidden=await p.locator('thead th:last-child').evaluate(e=>e.ownerDocument.defaultView.getComputedStyle(e).display)
  const showCapital=w<760||w>940
  assert.equal(headers.length,cellCount,'Header count at '+w)
  assert.equal(headers.includes('Paid-up capital'),showCapital,'Capital header at '+w)
  assert.equal(Boolean(amount),showCapital,'Capital value at '+w)
  items.push({w,headers,cellCount,amount,hidden,pass:true})
 }
 await client.detach()
 return items
}
