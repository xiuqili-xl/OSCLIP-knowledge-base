# OSCLIP Knowledge Base Project

This is a test website for the OSCLIP Knowledge Base Project. AKA, it's under active development.

This README file, currently, serves as a note taking document during development. It will be cleaned up later.

## Keep in mind

* Look into [configuring issue template](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository)
    * Inputing new resource
    * Updating or correcting an existing resource
* Google analytics in config.yml -- set up in config file before user testing starts
* Social media in the footer -- set up in config.yml
* Copyright and licensing?
* Have a section on how to contribute? (aka CONTRIBUTING.md) 
    * Investigate automated workflow through GitHub actions for submitting new resources?
* Notes for maintainers: controlled vocabulary
* Resources to add before user testing: Crossref, Datacite, 


## Reference 

This site was built upon [barryclark/jekyll-now](https://github.com/barryclark/jekyll-now) -- MIT license. Full citation TBA

Brendon's github repository with the prototype https://github.com/bhonick/osclip-knowledge-base-prototype


## Local development

* Install Jekyll and plug-ins.
    * Follow [installation instruction](https://jekyllrb.com/docs/installation/) on the Jekyll website to install Jekyll.
    * Use `gem install github-pages` to install plug-ins in one fell swoop. This mirrors the plug-ins used by GitHub Pages on your local machine including Jekyll, Sass, etc.
* Serve the site using `jekyll serve`
* Open the local preview at http://127.0.0.1:4000/OSCLIP-knowledge-base/. Keep the repository path in the URL to match GitHub Pages. 
* Restart the server after editing `_config.yml` so Jekyll reads the new settings.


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

