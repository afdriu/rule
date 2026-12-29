// TikTok 信息流去广告：删除 aweme_list 中 is_ads/ad 标记条目
let body = $response.body;
try {
  let obj = JSON.parse(body);
  const clean = (o) => {
    if (Array.isArray(o)) return o.filter(i => !(i && (i.is_ads || i.ad_info || i.raw_ad_data))).map(clean);
    if (o && typeof o === 'object') { for (const k in o) o[k] = clean(o[k]); }
    return o;
  };
  body = JSON.stringify(clean(obj));
} catch (e) {}
$done({ body });
