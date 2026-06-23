import re

path = "dist/standalone/index.html"
content = open(path, encoding="utf-8").read()

# 1. Remove Google Fonts @import from inside the inlined CSS
content = re.sub(r'@import\s*"https://fonts\.googleapis\.com[^"]*"\s*;?', '', content)
content = re.sub(r"@import\s*'https://fonts\.googleapis\.com[^']*'\s*;?", '', content)

# 2. Move <style> block to BEFORE <script> in the head
style_match = re.search(r'<style>.*?</style>', content, re.DOTALL)
if style_match:
    style_block = style_match.group(0)
    content = content.replace(style_block, '', 1)
    content = content.replace(
        '<script type="module" crossorigin>',
        style_block + '\n    <script type="module" crossorigin>',
        1
    )
    print("Style moved before script: OK")
else:
    print("WARNING: No <style> block found!")

# 3. Inject browser compatibility check before React loads
COMPAT_SCRIPT = '''<script>
(function(){
  var ok = true;
  try {
    if (!CSS.supports('selector(:is(a))')) ok = false;
    if (!window.CSS || typeof CSS.supports !== 'function') ok = false;
  } catch(e) { ok = false; }
  if (!ok) {
    document.addEventListener('DOMContentLoaded', function() {
      var d = document.createElement('div');
      d.style.cssText = 'position:fixed;top:0;left:0;width:100%;padding:20px;background:#b91c1c;color:#fff;font-family:Arial,sans-serif;font-size:16px;z-index:99999;text-align:center;';
      d.innerHTML = '<strong>Browser purana hai!</strong> K9 HMS ke liye Chrome 99+ ya Edge 99+ chahiye. <a href="https://www.google.com/chrome" style="color:#fef08a;text-decoration:underline;" target="_blank">Chrome download karein</a>';
      document.body.prepend(d);
    });
  }
})();
</script>
'''

# Insert compat script right before the main module script
content = content.replace(
    '<script type="module" crossorigin>',
    COMPAT_SCRIPT + '<script type="module" crossorigin>',
    1
)
print("Browser compat check injected: OK")

open(path, "w", encoding="utf-8").write(content)

# Verify
c2 = open(path, encoding="utf-8").read()
style_pos = c2.find('<style>')
script_pos = c2.find('<script type="module"')
fonts_in_css = 'fonts.googleapis.com' in c2[style_pos:style_pos+500] if style_pos > 0 else False
print(f"Style at: {style_pos}, Main script at: {script_pos}")
print(f"Style before script: {style_pos < script_pos}")
print(f"Google Fonts in CSS: {fonts_in_css}")
print(f"File size: {len(c2)//1024} KB")
print("All done!")
