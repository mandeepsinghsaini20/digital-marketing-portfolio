# Domain Connection & Google Search Console Setup Guide

## Your Domain: seo-expert.website

This guide will help you connect your GoDaddy domain to Vercel and submit your site to Google Search Console.

---

## PART 1: Connect GoDaddy Domain to Vercel

### Step 1: Deploy to Vercel First
1. Click **"Publish"** button in top-right corner of v0
2. Connect your GitHub repository (or create a new one)
3. Vercel will deploy your site automatically
4. You'll get a temporary Vercel URL like: `portfolio.vercel.app`

### Step 2: Connect Domain in Vercel Dashboard

**In Vercel:**
1. Go to your project dashboard
2. Click **Settings** → **Domains**
3. Click **"Add Domain"**
4. Enter: `seo-expert.website`
5. Choose connection method (see next step)

### Step 3: Update DNS Records in GoDaddy

Vercel will give you DNS records to add. Choose ONE method:

#### **Method A: Change Nameservers (Recommended - Easiest)**

Vercel will provide 4 nameservers. In GoDaddy:

1. Log into [GoDaddy.com](https://godaddy.com)
2. Go to **My Products**
3. Find `seo-expert.website` → Click **DNS**
4. Scroll to **Nameservers**
5. Click **Change Nameservers**
6. Replace with Vercel's nameservers:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`
   - `ns3.vercel-dns.com`
   - `ns4.vercel-dns.com`
7. Click **Save**
8. Wait 24-48 hours for propagation

#### **Method B: Add DNS Records (If you prefer to keep GoDaddy nameservers)**

In GoDaddy DNS settings, add these records:

| Type | Name | Value |
|------|------|-------|
| A | @ | `76.76.19.165` |
| CNAME | www | `cname.vercel-dns.com` |

*(Vercel will provide exact IPs - these are examples)*

### Step 4: Verify in Vercel

1. Return to Vercel → Domains
2. Your domain should show **"Valid Configuration"** (green checkmark)
3. Once verified, your site is live at: `https://seo-expert.website`

**Note:** DNS propagation can take 24-48 hours. Be patient.

---

## PART 2: Submit to Google Search Console

### Step 1: Create/Access Google Search Console

1. Go to [Google Search Console](https://search.google.com/search-console)
2. Sign in with your Google account (or create one)
3. Click **"Add property"** (top left)

### Step 2: Add Your Domain Property

**Two ways to verify:**

#### **Method A: Domain Name Verification (Recommended)**
1. Select **"Domain"** (not URL prefix)
2. Enter: `seo-expert.website`
3. Click **Continue**
4. Google shows DNS verification method
5. Copy the TXT record provided

#### **In GoDaddy - Add TXT Record:**
1. Log into [GoDaddy.com](https://godaddy.com)
2. Go to **My Products** → **DNS**
3. Scroll to **Records**
4. Click **Add Record**
5. Select **TXT** type
6. For **Name**: leave blank or enter `@`
7. For **Value**: Paste the TXT record from Google Search Console
8. Click **Save**
9. Return to Google Search Console
10. Click **Verify** (may take a few minutes)

#### **Method B: URL Prefix (Alternative)**
1. Select **"URL prefix"**
2. Enter: `https://seo-expert.website`
3. Click **Continue**
4. Choose verification method:
   - HTML file (download & upload)
   - HTML tag (add to homepage)
   - DNS record
   - Google Analytics
   - Google Tag Manager

### Step 3: Complete Verification

Once verified (green checkmark appears):
- Google has confirmed you own the domain
- You can now manage your site's presence in search results

### Step 4: Submit Sitemap

After verification:

1. In Google Search Console, left sidebar → **Sitemaps**
2. Click **"Add/test sitemap"**
3. Enter: `seo-expert.website/sitemap.xml`
4. Click **Submit**

Google will now crawl and index your site.

### Step 5: Request Indexing

1. In Google Search Console → **URL Inspection**
2. Enter your homepage: `https://seo-expert.website`
3. Click **Request indexing**
4. Google will crawl and index the page
5. Repeat for other important pages:
   - `/about`
   - `/services`
   - `/blog`
   - `/contact`

---

## Timeline & What to Expect

**Immediately:**
- Domain connected to Vercel ✓
- Site live at seo-expert.website ✓

**Within 1-24 hours:**
- DNS propagation complete
- Google Search Console verification complete

**Within 7 days:**
- First pages appear in Google search results
- Initial crawling and indexing

**Within 4-12 weeks:**
- Full site indexed
- Rankings stabilize
- Traffic data available

---

## Verification Checklist

After completing both tasks, verify:

- [ ] Domain loads in browser: https://seo-expert.website
- [ ] HTTPS works (green lock icon)
- [ ] Vercel shows "Valid Configuration"
- [ ] Google Search Console shows verification ✓
- [ ] Sitemap submitted in GSC
- [ ] Homepage indexed in Google (check: `site:seo-expert.website`)

---

## Troubleshooting

### Domain Not Loading
- DNS changes take 24-48 hours to propagate
- Check nameservers actually changed in GoDaddy
- Try clearing browser cache (Ctrl+Shift+Delete)
- Wait and try again later

### Verification Fails in Google Search Console
- Check TXT record was added correctly in GoDaddy
- DNS records propagate slowly - wait 24 hours
- Try alternative verification method (HTML tag or file)

### Site Not Appearing in Google Search
- Submit sitemap in Google Search Console
- Request indexing for homepage
- Check for crawl errors in GSC
- Wait 1-4 weeks for initial indexing

### SSL Certificate Issues
- Vercel automatically handles HTTPS
- If https://seo-expert.website shows warning, wait 10 minutes
- Clear browser cache and try again

---

## After Setup - Next Steps

1. **Monitor in Google Search Console:**
   - Click through rate
   - Impressions
   - Average position
   - Crawl stats

2. **Set Up Google Analytics (Optional):**
   - Better understand visitor behavior
   - Track conversions

3. **Monitor Rankings:**
   - Track position of key pages
   - Identify opportunities

4. **Content Optimization:**
   - Add more blog posts
   - Improve underperforming pages
   - Build backlinks

5. **Regular Maintenance:**
   - Monitor performance
   - Fix crawl errors
   - Update content regularly

---

## Support Links

- [Vercel Domains Documentation](https://vercel.com/docs/concepts/projects/domains)
- [Google Search Console Help](https://support.google.com/webmasters)
- [GoDaddy DNS Management](https://www.godaddy.com/help/managing-dns-for-your-domain-680)
- [Google Search Console Verification](https://support.google.com/webmasters/answer/9008080)

---

**Your domain will be live and indexed within 24-48 hours!** 🚀

For questions during setup, refer to the specific sections above.
