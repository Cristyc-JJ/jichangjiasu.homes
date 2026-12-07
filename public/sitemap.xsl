<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="2.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8" />
        <title>XML Sitemap - 机速研究所 (jichangjiasu.homes)</title>
        <style>
          body { font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif; margin: 0; padding: 2.5rem 1.5rem; background: #f5f8fa; color: #0b2538; }
          .wrap { max-width: 1080px; margin: 0 auto; background: #fff; border-radius: 20px; padding: 2rem; box-shadow: 0 12px 32px -12px rgba(11,37,56,0.12); border: 1px solid #e5f3f8; }
          h1 { margin: 0 0 0.5rem; font-size: 1.5rem; color: #0b2538; }
          p { margin: 0 0 1.5rem; color: #3f5e73; font-size: 0.9rem; }
          table { width: 100%; border-collapse: collapse; font-size: 0.86rem; }
          th { text-align: left; padding: 0.75rem 0.9rem; background: #e5f3f8; color: #0b2538; font-weight: 700; border-bottom: 1px solid #cde4ee; }
          td { padding: 0.65rem 0.9rem; border-bottom: 1px solid #eef4f7; }
          tr:hover td { background: #f7fbfd; }
          a { color: #1d7088; text-decoration: none; font-weight: 600; }
          a:hover { text-decoration: underline; }
        </style>
      </head>
      <body>
        <div class="wrap">
          <h1>机速研究所 (jichangjiasu.homes) — XML Sitemap</h1>
          <p>
            共收录 <xsl:value-of select="count(sitemap:urlset/sitemap:url) + count(sitemap:sitemapindex/sitemap:sitemap)" /> 条正式索引地址。
            返回 <a href="https://jichangjiasu.homes/">机速研究所首页</a>
          </p>
          <xsl:if test="sitemap:sitemapindex">
            <table>
              <thead>
                <tr>
                  <th>Sitemap URL</th>
                  <th>Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                  <tr>
                    <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc" /></a></td>
                    <td><xsl:value-of select="sitemap:lastmod" /></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
          <xsl:if test="sitemap:urlset">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>URL</th>
                  <th>Priority</th>
                  <th>ChangeFreq</th>
                  <th>Last Modified</th>
                </tr>
              </thead>
              <tbody>
                <xsl:for-each select="sitemap:urlset/sitemap:url">
                  <tr>
                    <td><xsl:value-of select="position()" /></td>
                    <td><a href="{sitemap:loc}"><xsl:value-of select="sitemap:loc" /></a></td>
                    <td><xsl:value-of select="sitemap:priority" /></td>
                    <td><xsl:value-of select="sitemap:changefreq" /></td>
                    <td><xsl:value-of select="sitemap:lastmod" /></td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </xsl:if>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
