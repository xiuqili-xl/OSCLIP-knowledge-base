# OSCLIP Knowledge Base Project

This is a test website for the OSCLIP Knowledge Base Project. AKA, it's under active development.

This README file, currently, serves as a note taking document during development. It will be cleaned up later.

## Keep in mind

* Google analytics in config.yml -- set up before user testing starts
* Social media in the footer (set up in config.yml) 
* Google analytics (also set up in config.yml)
* Copyright and licensing?
* Have a section on how to contribute? Investigate automated workflow through github actions?
* Notes for maintainers: controlled vocabulary
* Resources to add before user testing: Crossref, Datacite, 


## Reference 

This site was built upon [barryclark/jekyll-now](https://github.com/barryclark/jekyll-now) -- MIT license. Full citation TBA

Brendon's github repository with the prototype https://github.com/bhonick/osclip-knowledge-base-prototype


## Local preview

Use Ruby 3.3 with Bundler. The Gemfile pins the `github-pages` gem to the version in [GitHub Pages’ dependency list](https://pages.github.com/versions/), so the preview uses the Pages versions of Jekyll and its plugins.

From the repository root, run:

```sh
bundle install
JEKYLL_ENV=production bundle exec jekyll serve
```

Open [the local preview](http://127.0.0.1:4000/OSCLIP-knowledge-base/). Keep the repository path in the URL to match GitHub Pages. Restart the server after editing `_config.yml` so Jekyll reads the new settings.


## Troubleshooting

### If `bundle exec jekyll serve` fails after a macOS or Ruby upgrade

RubyGems may report that eventmachine is missing or that its native extensions aren’t built. From the same terminal where you run Jekyll, rebuild the affected gems for your active Ruby:

```
gem pristine eventmachine --version 1.2.7
gem pristine http_parser.rb --version 0.8.1
JEKYLL_ENV=production bundle exec jekyll serve
```

Use the versions shown in your error if they differ. If the `eventmachine` rebuild fails because it can’t find OpenSSL on a Homebrew setup, reinstall it with `gem install --user-install eventmachine -v 1.2.7 -- --with-openssl-dir="$(brew --prefix openssl@3)"`.


## Note for Jade

https://github.com/sfarrens/jekyll_tutorial
https://ubc-library-rc.github.io/intro-jekyll/concepts/

