import re
import json

with open('/Users/shiyasahmad/Downloads/Islify — Shop US Brands, Pay in KES.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Extract stores
# <div class="store-brand-area"><img alt="Banana Republic Factory" src="./Islify — Shop US Brands, Pay in KES_files/62a0b5565ce2f83f392ecbac.jpeg"></div><div class="store-info-area"><h3>Banana Republic Factory</h3><p>Official US Retailer</p></div><div class="store-metrics"><div class="metric-box"><strong>12</strong><span>Max Qty</span></div><div class="metric-box"><strong>4.5</strong><span>Rating</span></div></div>
stores = []
pattern = r'<img alt="([^"]+)" src="\./Islify[^"]+/([^"]+)">.*?<div class="metric-box"><strong>([^<]+)</strong>.*?<div class="metric-box"><strong>([^<]+)</strong>'
for match in re.finditer(pattern, html):
    stores.append({
        'name': match.group(1),
        'img': match.group(2),
        'qty': match.group(3),
        'rating': match.group(4)
    })

print("STORES:")
print(json.dumps(stores, indent=2))

# Extract products
# <div class="product-card-new"><div class="badge-tag">30% OFF</div><div class="product-img-wrap"><img src="./Islify — Shop US Brands, Pay in KES_files/0b8d7f38-8aff-4eb9-9ed0-d9851a7c00b9.ed12eeeb0756572615ce8b586a124654.jpeg" alt="Eucerin Advanced Repair Cream"></div><div class="product-info-wrap"><h4>Eucerin Advanced Repair Cream</h4><div class="rating-strip">★★★★★ <span>(450)</span></div><div class="price-row"><span class="price-now">KES 2,450</span><span class="price-old">KES 3,500</span></div></div></div>
products = []
pattern_prod = r'<div class="product-card-new">(?:<div class="badge-tag">([^<]+)</div>)?<div class="product-img-wrap"><img src="\./Islify[^"]+/([^"]+)" alt="([^"]+)"></div><div class="product-info-wrap"><h4>([^<]+)</h4>.*?<span class="price-now">([^<]+)</span>(?:<span class="price-old">([^<]+)</span>)?'
for match in re.finditer(pattern_prod, html):
    products.append({
        'badge': match.group(1),
        'img': match.group(2),
        'alt': match.group(3),
        'title': match.group(4),
        'price_now': match.group(5),
        'price_old': match.group(6)
    })

print("\nPRODUCTS:")
print(json.dumps(products, indent=2))

# Extract Steps
# <div class="step-card-new"><div class="step-number">1</div><div class="step-icon"><i class="fas fa-search"></i></div><h4>Browse &amp; Pick Your Product</h4><p>Search over 500 million authentic items directly from top US retailers.</p></div>
steps = []
pattern_step = r'<div class="step-card-new"><div class="step-number">([^<]+)</div>.*?<h4>([^<]+)</h4><p>([^<]+)</p></div>'
for match in re.finditer(pattern_step, html):
    # Unescape HTML entities manually for &amp;
    title = match.group(2).replace('&amp;', '&')
    steps.append({
        'num': match.group(1),
        'title': title,
        'desc': match.group(3)
    })

print("\nSTEPS:")
print(json.dumps(steps, indent=2))

# Extract FAQs
# <details class="faq-item-new"><summary>How long does delivery take?<i class="fas fa-chevron-down"></i></summary><div class="faq-answer"><p>We deliver to all 47 counties in Kenya within 7 to 12 business days from the moment your order is confirmed.</p></div></details>
faqs = []
pattern_faq = r'<details class="faq-item-new"><summary>([^<]+).*?</summary><div class="faq-answer"><p>([^<]+)</p></div></details>'
for match in re.finditer(pattern_faq, html):
    faqs.append({
        'q': match.group(1),
        'a': match.group(2)
    })

print("\nFAQS:")
print(json.dumps(faqs, indent=2))
