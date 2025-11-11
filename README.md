<div class="relative basis-auto flex-col -mb-(--composer-overlap-px) [--composer-overlap-px:28px] grow flex overflow-hidden"><div class="relative h-full"><div class="flex h-full flex-col overflow-y-auto thread-xl:pt-(--header-height) [scrollbar-gutter:stable_both-edges]"><div class="flex flex-col text-sm thread-xl:pt-header-height keyboard-open:pb-[calc(var(--composer-height,100px)+var(--screen-keyboard-height,0))] pb-25"><article class="text-token-text-primary w-full focus:outline-none [--shadow-height:45px] has-data-writing-block:pointer-events-none has-data-writing-block:-mt-(--shadow-height) has-data-writing-block:pt-(--shadow-height) [&amp;:has([data-writing-block])&gt;*]:pointer-events-auto [content-visibility:auto] supports-[content-visibility:auto]:[contain-intrinsic-size:auto_100lvh] scroll-mt-[calc(var(--header-height)+min(200px,max(70px,20svh)))]" tabindex="-1" dir="auto" data-turn-id="d8fd25ad-4b7b-4726-b386-a3ab75bb68b9" data-testid="conversation-turn-60" data-scroll-anchor="true" data-turn="assistant"><div class="text-base my-auto mx-auto pb-10 [--thread-content-margin:--spacing(4)] thread-sm:[--thread-content-margin:--spacing(6)] thread-lg:[--thread-content-margin:--spacing(16)] px-(--thread-content-margin)"><div class="[--thread-content-max-width:40rem] thread-lg:[--thread-content-max-width:48rem] mx-auto max-w-(--thread-content-max-width) flex-1 group/turn-messages focus-visible:outline-hidden relative flex w-full min-w-0 flex-col agent-turn" tabindex="-1"><div class="flex max-w-full flex-col grow"><div data-message-author-role="assistant" data-message-id="d8fd25ad-4b7b-4726-b386-a3ab75bb68b9" dir="auto" class="min-h-8 text-message relative flex w-full flex-col items-end gap-2 text-start break-words whitespace-normal [.text-message+&amp;]:mt-1" data-message-model-slug="gpt-5"><div class="flex w-full flex-col gap-1 empty:hidden first:pt-[1px]"><div class="markdown prose dark:prose-invert w-full break-words light markdown-new-styling"><h1 data-start="338" data-end="397">Blog Platform Backend (Node.js + Express + PostgreSQL)</h1>
<h3 data-start="399" data-end="417">💡 Description</h3>
<p data-start="418" data-end="688">The <strong data-start="422" data-end="447">Blog Platform Backend</strong> is a fully functional server-side application built using <strong data-start="506" data-end="517">Node.js</strong>, <strong data-start="519" data-end="530">Express</strong>, and <strong data-start="536" data-end="550">PostgreSQL</strong>.<br data-start="551" data-end="554">
It provides a secure and efficient API that allows users to <strong data-start="614" data-end="673">register, log in, create blogs, rate posts, and comment</strong> on articles.</p>
<p data-start="690" data-end="911">The project follows the <strong data-start="714" data-end="755">Controller–Service–Repository pattern</strong>, a professional architecture commonly used in modern backend development. This ensures the code is well-structured, modular, and easy to maintain or scale.</p>
<hr data-start="913" data-end="916">
<h2 data-start="918" data-end="938">🌟 Key Objectives</h2>
<ul data-start="939" data-end="1315">
<li data-start="939" data-end="1012">
<p data-start="941" data-end="1012">To build a scalable and secure RESTful API for managing blog content.</p>
</li>
<li data-start="1013" data-end="1084">
<p data-start="1015" data-end="1084">To implement <strong data-start="1028" data-end="1056">JWT-based authentication</strong> for secure user sessions.</p>
</li>
<li data-start="1085" data-end="1159">
<p data-start="1087" data-end="1159">To integrate <strong data-start="1100" data-end="1114">PostgreSQL</strong> for relational data storage and retrieval.</p>
</li>
<li data-start="1160" data-end="1252">
<p data-start="1162" data-end="1252">To demonstrate clean code structure using <strong data-start="1204" data-end="1226">repository pattern</strong> and <strong data-start="1231" data-end="1249">service layers</strong>.</p>
</li>
<li data-start="1253" data-end="1315">
<p data-start="1255" data-end="1315">To apply automated testing using <strong data-start="1288" data-end="1296">Jest</strong> and <strong data-start="1301" data-end="1314">Supertest</strong>.</p>
</li>
</ul>
<hr data-start="1317" data-end="1320">
<h2 data-start="1322" data-end="1336">🚀 Features</h2>
<p data-start="1337" data-end="1738">✅ User registration and login using JWT authentication<br data-start="1391" data-end="1394">
✅ Create, edit, and delete blog posts<br data-start="1431" data-end="1434">
✅ Add comments and ratings (1–5 scale) to blogs<br data-start="1481" data-end="1484">
✅ View blogs with their comments and average ratings<br data-start="1536" data-end="1539">
✅ Proper validation and error handling<br data-start="1577" data-end="1580">
✅ Modular folder structure with clean separation of concerns<br data-start="1640" data-end="1643">
✅ Uses Plain SQL queries for database operations<br data-start="1691" data-end="1694">
✅ Supports testing with Jest and Supertest</p>
<hr data-start="1740" data-end="1743">
<h2 data-start="1745" data-end="1772">🧱 Architecture Overview</h2>
<p data-start="1774" data-end="1825">The project follows a <strong data-start="1796" data-end="1824">three-layer architecture</strong>:</p>
<pre class="overflow-visible!" data-start="1826" data-end="1887"><div class="contain-inline-size rounded-2xl relative bg-token-sidebar-surface-primary"><div class="sticky top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span><span class="hljs-built_in">Client</span></span><span> → Controller → Service → Repository → Database
</span></span></code></div></div></pre>
<div class="_tableContainer_1rjym_1"><div tabindex="-1" class="group _tableWrapper_1rjym_13 flex w-fit flex-col-reverse">


![Image](https://github.com/user-attachments/assets/d5d9b875-83f4-445b-9227-c54b85a5269f)
![Image](https://github.com/user-attachments/assets/b27b2dff-62f9-4a0d-add1-8df7770c9e64)
![Image](https://github.com/user-attachments/assets/85ca27f9-0fa0-4726-b023-06b587c7942b)
![Image](https://github.com/user-attachments/assets/5871ff72-01d9-40bd-9be7-f3265c143ded)
![Image](https://github.com/user-attachments/assets/09955769-32e4-4b7d-8199-08878d728b22)
![Image](https://github.com/user-attachments/assets/5a68f573-f5c3-47a7-a917-bdfccb9c9e5d)
![Image](https://github.com/user-attachments/assets/bdf107a4-de07-45ed-937f-4f87941b8366)
