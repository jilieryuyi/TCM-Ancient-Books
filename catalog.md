---
title: "岐黄书库总目录"
date: 2026-11-27
tags: ["书籍", "索引"]
permalink: /catalog.html
---

<section class="hero">
  <div class="hero-main">
    <h1>岐黄书库总目录</h1>
    <p>全部古籍原文一览，按编号排列。</p>
  </div>
  {% include qr.html %}
</section>

{%- assign books = site.pages | where_exp: "p", "p.book" | sort: "num" -%}
<table>
  <thead>
    <tr><th>编号</th><th>书名</th><th>类目</th><th>大小</th></tr>
  </thead>
  <tbody>
    {%- for b in books %}
    <tr>
      <td>{{ b.num }}</td>
      <td><a href="{{ b.url | relative_url }}">{{ b.title }}</a></td>
      <td>{{ b.kind }}</td>
      <td>{{ b.size }}</td>
    </tr>
    {%- endfor %}
  </tbody>
</table>
