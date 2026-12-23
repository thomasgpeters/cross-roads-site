# Cross-Roads — public site

A truck-stop ministry sharing the Gospel of the Lord Jesus Christ with the people of the road.

A static site (Jekyll + Bootstrap 5) published by GitHub Pages: a home page and a blog.
Every push to `main` goes live within a minute or two.

| Where | What |
|---|---|
| `_posts/` | Blog posts, one Markdown file each |
| `_data/strings.yml` | All fixed wording |
| `_config.yml` | Site address, contact and social links |
| `_data/themes.yml`, `assets/css/themes/` | Themes: Base, Light, Dark, Colorful |
| `_layouts/`, `_includes/` | Page building blocks |
| `tools/add-photo.py` | Shrinks a photo and strips its GPS and phone data |

## First-time setup

GitHub → this repository → Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

## Preview locally

```bash
bundle install && bundle exec jekyll serve
```

Then open <http://localhost:4000/cross-roads-site/>.

## Credits

Bootstrap and Bootstrap Icons (MIT); Oswald and Source Sans 3 (SIL OFL). Licenses are beside
each in `assets/vendor/`. Ministry logo, photos and posts © Cross-Roads.
