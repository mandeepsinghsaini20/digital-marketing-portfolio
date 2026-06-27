# Quick Setup Checklist - seo-expert.website

## Your Domain: **seo-expert.website**

---

## STEP 1: Deploy to Vercel (5 minutes)

- [ ] Click **"Publish"** in v0 top-right corner
- [ ] Connect GitHub repository (create new if needed)
- [ ] Vercel auto-deploys
- [ ] Copy temporary Vercel URL (you'll see: projectname.vercel.app)

---

## STEP 2: Connect Domain in Vercel (5 minutes)

**In Vercel Dashboard:**
1. [ ] Open your project → Settings → Domains
2. [ ] Click "Add Domain"
3. [ ] Enter: `seo-expert.website`
4. [ ] Choose nameserver method (recommended)
5. [ ] Copy the 4 Vercel nameservers provided

---

## STEP 3: Update Nameservers in GoDaddy (5 minutes)

**In GoDaddy Dashboard:**
1. [ ] Log into godaddy.com
2. [ ] Go to My Products → Find seo-expert.website
3. [ ] Click DNS
4. [ ] Find "Nameservers" section
5. [ ] Click "Change Nameservers"
6. [ ] Replace with Vercel's 4 nameservers:
   - `ns1.vercel-dns.com`
   - `ns2.vercel-dns.com`
   - `ns3.vercel-dns.com`
   - `ns4.vercel-dns.com`
7. [ ] Click Save
8. [ ] **WAIT 24-48 HOURS** for DNS propagation

---

## STEP 4: Verify Domain in Vercel (1 minute)

- [ ] Return to Vercel Domains page
- [ ] Check that seo-expert.website shows **"Valid Configuration"** (green)
- [ ] Your site is now live: https://seo-expert.website

---

## STEP 5: Verify in Google Search Console (10 minutes)

**Setting up GSC:**
1. [ ] Go to [search.google.com/search-console](https://search.google.com/search-console)
2. [ ] Sign in with Google account
3. [ ] Click "Add property"
4. [ ] Select "Domain"
5. [ ] Enter: `seo-expert.website`
6. [ ] Click Continue
7. [ ] Google shows TXT record verification

**Adding TXT Record in GoDaddy:**
1. [ ] Go back to GoDaddy DNS
2. [ ] Add new TXT record
3. [ ] Paste Google's verification code
4. [ ] Save
5. [ ] Return to Google Search Console
6. [ ] Click "Verify"
7. [ ] **Wait 5-15 minutes** for verification

---

## STEP 6: Submit Sitemap to Google (3 minutes)

Once verified in GSC:
1. [ ] Left sidebar → Sitemaps
2. [ ] Click "Add/test sitemap"
3. [ ] Enter: `seo-expert.website/sitemap.xml`
4. [ ] Click Submit
5. [ ] Google starts crawling your site

---

## STEP 7: Request Indexing (5 minutes)

In Google Search Console:
1. [ ] Top search bar → URL Inspection
2. [ ] Enter: `https://seo-expert.website`
3. [ ] Click "Request indexing"
4. [ ] Repeat for key pages:
   - [ ] /about
   - [ ] /services
   - [ ] /blog
   - [ ] /contact

---

## VERIFICATION

Check these after setup:

- [ ] https://seo-expert.website loads in browser
- [ ] HTTPS works (green lock icon)
- [ ] Vercel shows "Valid Configuration"
- [ ] Google Search Console verified (green checkmark)
- [ ] Sitemap shows in GSC
- [ ] Google indexed homepage: Search "site:seo-expert.website"

---

## Timeline

| When | What Happens |
|------|--------------|
| Now | Deploy to Vercel |
| 5 min | Add domain in Vercel |
| 5 min | Change nameservers in GoDaddy |
| 24-48 hrs | DNS propagates, site live |
| 1-24 hrs | GSC verification complete |
| 7 days | Pages start appearing in Google |
| 4-12 weeks | Full indexing complete |

---

## Total Active Work Time: ~25-30 minutes
## Total Waiting Time: 24-48 hours for DNS propagation

---

## Problems?

| Issue | Solution |
|-------|----------|
| Domain not loading | Wait 24-48 hrs, clear cache |
| DNS not updating | Check nameservers in GoDaddy |
| GSC verification fails | Check TXT record added correctly, wait 24 hrs |
| Site not indexed | Submit sitemap, request indexing in GSC |
| HTTPS shows warning | Wait 10 mins, clear cache, try again |

---

## Key Information

- **Your Domain:** seo-expert.website
- **Google Search Console:** https://search.google.com/search-console
- **Vercel Dashboard:** https://vercel.com/dashboard
- **GoDaddy Dashboard:** https://godaddy.com/domains

---

**You're ready to go!** Follow these steps and your site will be live and indexed within 2 days. 🚀
