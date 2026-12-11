# OSCLIP Knowledge Base Project

This is a test website for the OSCLIP Knowledge Base Project. AKA, it's under development.

The README, currently, serves as a note taking document during development. It will be cleaned up later.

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


## Local deployment

1. Install Jekyll and plug-ins in one fell swoop using `gem install github-pages`. For more information about Jekyll installation see [installation instructions on the Jekyll website](https://jekyllrb.com/docs/installation/)
2. Serve the site by running `jekyll serve`
3. View your website at http://127.0.0.1:4000/
4. Commit any changes and push everything to the master branch of your GitHub user repository. GitHub Pages will then rebuild and serve your website


## Troubleshooting

### If `jekyll serve` fails after a macOS or Ruby upgrade

RubyGems may report that eventmachine is missing or that its native extensions aren’t built. From the same terminal where you run Jekyll, rebuild the affected gems for your active Ruby:

```
gem pristine eventmachine --version 1.2.7
gem pristine http_parser.rb --version 0.8.1
jekyll serve
```

Use the versions shown in your error if they differ. If the `eventmachine` rebuild fails because it can’t find OpenSSL on a Homebrew setup, reinstall it with `gem install --user-install eventmachine -v 1.2.7 -- --with-openssl-dir="$(brew --prefix openssl@3)"`.


## Note for Jade

https://github.com/sfarrens/jekyll_tutorial
https://ubc-library-rc.github.io/intro-jekyll/concepts/

