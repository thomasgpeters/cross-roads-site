# Cross-Roads public site — notes for Claude

Public website for Tom's truck-stop ministry: a home page and a blog. Jekyll, built by GitHub
Pages from `main`. **This repository is public: everything committed here can be read by anyone.**

## Blog posts by chat (the main job here)

Tom tells you what happened, often by voice-to-text from the road. You turn it into a post.

1. Write it in Tom's voice, first person, plain and warm. Fix grammar and dictation slips.
   Use only what Tom told you: never invent people, places, conversations, conversions or quotes.
   Ask if something important is unclear.
2. Protect the people he meets: first names at most, and only if Tom gives them. Leave out phone
   numbers, employers and anything told in confidence. If a story is sensitive (health, prayer
   requests, family) ask Tom whether the person agreed to share it.
3. Quote Scripture from the King James Version, word for word. Check the wording and reference;
   if you cannot check it, tell Tom.
4. Save it as `_posts/YYYY-MM-DD-short-title.md` (date in US Eastern time; a future date will not show):

   ```markdown
   ---
   title: "Coffee at the fuel island"
   date: 2026-01-31
   location: Breezewood, PA            # optional; town is enough, never his live position
   photo: /assets/img/blog/name.jpg    # optional
   photo_alt: What the photo shows     # required with a photo
   description: One sentence used on cards, in search results and when the link is shared.
   ---

   Post text in Markdown. For Scripture:

   > “For God so loved the world…” <cite>John 3:16</cite>
   ```

5. Photos: always run `python3 tools/add-photo.py <photo> <name>`; never commit an original
   (phone photos carry GPS location). If a face, name badge or license plate is recognizable,
   ask Tom whether that is OK.
6. Show Tom the finished post in chat and ask to publish. **When he says to publish, commit it and
   push to `main`: that is what puts it live.** Then give him the link:
   `<url><baseurl>/blog/YYYY/MM/short-title/`.

Edits and removals work the same way. Tell Tom that a removed post still exists in the public
git history.

## Everything else

- The look is the locked `design-v1.1` from the private Cross-Roads repository. Do not change
  colors, fonts, layout, hero images, logo or motion unless Tom asks. New styling goes in
  `assets/css/blog.css` and uses `--cr-*` tokens only.
- Fixed wording lives in `_data/strings.yml`, settings in `_config.yml`.
- Never copy private material here: legal papers, prayer requests, admin code, addresses.
- No donation links or requests, and no "nonprofit" or "tax-deductible" wording, until Tom
  confirms the incorporation and tax-status checklist is complete.
- Test with `bundle install && bundle exec jekyll build` before pushing layout changes.
