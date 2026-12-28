/**
 * CircumNet Blogs Content Store (circumnet.com)
 * Edit this file to publish new blogs, research essays, analysis, and study posts.
 */

window.CIRCUMNET_DATA = {
  socials: {
    linkedin: 'https://www.linkedin.com/in/samirmarch/',
    x: 'https://x.com/samir_march',
    instagram: 'https://www.instagram.com/samirmarch_/',
    youtube: 'https://www.youtube.com/@SamirMarch'
  },

  categories: ['All', 'Technology', 'Science', 'Engineering', 'Ideas'],

  posts: [
    {
      slug: 'energy-transitions-thermodynamics-reality',
      category: 'Science',
      featured: true,
      edition: 'Research · Dec 2026',
      readTime: '5 min read',
      title: 'Energy Transitions Meet Thermodynamics: Why Scale & Storage Matter',
      summary: 'Connecting solar, wind, hydrogen, and grid design back to energy density, efficiency limits, and the real industrial heat demands covered in chemical engineering.',
      tags: ['science', 'energy', 'thermodynamics', 'systems'],
      sections: [
        {
          heading: 'Electricity is only one piece of the energy puzzle',
          paragraphs: [
            'Conversations about clean energy frequently focus on electricity generation alone. Yet modern civilization depends equally on high-temperature industrial process heat, fertilizers, petrochemicals, steel, and cement—sectors governed directly by thermodynamics and mass balance.'
          ]
        },
        {
          heading: 'What core engineering laws remind us',
          bullets: [
            'Conversion losses compound: every additional transformation (electricity → fuel → heat/motion) pays an efficiency penalty.',
            'Energy density matters for aviation, heavy freight, and industrial feedstocks.',
            'Storage duration, not just peak generation capacity, determines grid reliability.'
          ],
          callout: 'Science literacy turns slogans into solvable engineering questions—bridging subjects like CHE-204 (Renewable Energy) and CHE-307 (Thermodynamics) directly with real-world energy systems.'
        }
      ]
    },
    {
      slug: 'understanding-unit-operations-vs-processes',
      category: 'Engineering',
      featured: false,
      edition: 'Study Note · Dec 2026',
      readTime: '4 min read',
      title: 'Unit Operations vs. Unit Processes: A First-Principles Primer',
      summary: 'Core Semester 1 Engineering mental model distilled from CHE-101 & CHE-104—why separating physical change from chemical transformation unlocks every flowsheet.',
      tags: ['engineering', 'unit-operations', 'sem-1', 'notes'],
      sections: [
        {
          heading: 'The simplest way to read any chemical plant',
          paragraphs: [
            'Every industrial flowsheet—from a refinery to a fertilizer plant—can be decomposed into two building blocks: Unit Operations (physical changes) and Unit Processes (chemical transformations).'
          ],
          bullets: [
            'Unit Operations change physical state, size, energy, or composition without altering molecular identity: crushing, screening, pumping, filtration, heat exchange, distillation, drying.',
            'Unit Processes involve chemical reactions that form new molecules: esterification, pyrolysis, hydrogenation, cracking, polymerization, oxidation.'
          ]
        },
        {
          heading: 'How to connect this across your semesters',
          paragraphs: [
            'Semester 1 introduces the vocabulary (CHE-101, CHE-104). Semester 2 splits into Reaction Engineering (CHE-201), Fluid Mechanics (CHE-209), and Mechanical Operation (CHE-207). Semesters 4 and 5 cover Heat Transfer, Mass Transfer, Control, and Equipment Design.'
          ],
          callout: 'Open the Engineering page to browse every semester’s units, practicals, and textbook references from the 2024–25 DSEU syllabus.'
        }
      ]
    },
    {
      slug: 'why-i-built-circumnet',
      category: 'Ideas',
      featured: false,
      edition: 'Blog · Dec 2026',
      readTime: '3 min read',
      title: 'Why I Built CircumNet: Writing, Studying & Thinking in Public',
      summary: 'The story behind turning circumnet.com into a home for blogs on science, technology, ideas, my life path, and Engineering study notes.',
      tags: ['blog', 'life-path', 'writing', 'circumnet'],
      sections: [
        {
          heading: 'One calm place instead of scattered fragments',
          paragraphs: [
            'Most of what I care about does not fit neatly inside a single social feed: science and technology essays demand room to breathe, and Engineering subjects need structured semester-by-semester notes.'
          ]
        },
        {
          heading: 'What this platform holds',
          bullets: [
            'Blogs, research, and analysis across technology, science, and engineering.',
            'Semester-by-semester syllabus & notes anchored directly to the DSEU Diploma in Chemical Engineering.',
            'Reflections on learning, curiosity, and building on the open web.'
          ],
          callout: 'Every post is meant to be readable, direct, and easy to revisit months later—built on plain static files with zero clutter.'
        }
      ]
    },
    {
      slug: 'wsl-setup-guide',
      category: 'Technology',
      featured: false,
      edition: 'Guide · Dec 2026',
      readTime: '6 min read',
      title: 'Setting Up a Clean, Fast WSL 2 Environment for Study & Code',
      summary: 'Practical notes on installing WSL 2, tuning RAM with .wslconfig, keeping project files on ext4 for speed, and integrating Python/engineering tools cleanly on Windows.',
      tags: ['wsl2', 'linux', 'python', 'tooling'],
      sections: [
        {
          heading: '1. Clean installation on Windows',
          paragraphs: [
            'Whether you are running Python scripts for Chemical Process Calculation labs (CHE-103 / CHE-206) or building web projects, WSL 2 gives you a fast, native Linux environment right beside Windows.'
          ],
          code: {
            label: 'powershell · administrator',
            content: 'wsl --install -d Ubuntu\nwsl --update\nwsl --list --verbose'
          }
        },
        {
          heading: '2. Keep active repositories on ext4 & cap RAM',
          paragraphs: [
            'Store projects inside ~/projects instead of /mnt/c/ to avoid cross-OS filesystem overhead, and configure a balanced %UserProfile%\\.wslconfig file so the VM stays predictable.'
          ],
          code: {
            label: '%UserProfile%\\.wslconfig',
            content: '[wsl2]\nmemory=6GB\nprocessors=4\nswap=2GB\nnetworkingMode=mirrored\ndnsTunneling=true'
          },
          paragraphsAfter: [
            'Run wsl --shutdown in PowerShell once after editing .wslconfig, then reopen your terminal.'
          ]
        }
      ]
    },
    {
      slug: 'open-web-static-publishing',
      category: 'Technology',
      featured: false,
      edition: 'Analysis · Dec 2026',
      readTime: '4 min read',
      title: 'Why Plain Static Publishing Still Matters on the Modern Web',
      summary: 'Owning your domain, keeping documents fast and readable without bloat, and resisting algorithmic churn when building long-term research archives.',
      tags: ['web', 'technology', 'writing', 'static'],
      sections: [
        {
          heading: 'Durability beats novelty for personal research',
          paragraphs: [
            'Social platforms optimize for immediacy, not permanence. A site built on plain HTML, CSS, and lightweight JavaScript loads instantly even on weak mobile connections, stays readable years later, and keeps your blogs and study notes completely under your own domain.'
          ],
          bullets: [
            'Zero runtime bloat or fragile build breakages when returning to publish a post.',
            'Direct links (#blog/slug and #course/CHE-307) make sharing notes with classmates effortless.',
            'Clean reading contrast and dark mode respect long study sessions.'
          ]
        }
      ]
    }
  ]
};
