# What a US LLC costs a non-US resident

Two small tables for founders who own a US LLC from abroad:

| File | What it holds | Page |
|---|---|---|
| [`data/us-llc-costs.csv`](data/us-llc-costs.csv) | State fees, deadlines and three-year totals for 14 states, with a source for each fee | [US LLC cost data by state](https://www.uscompanycost.com/data/) |
| [`data/us-bank-country-rules.csv`](data/us-bank-country-rules.csv) | For 196 countries: whether Mercury and Relay list the country as refused, and whether Bluevine lists it as accepted | [US bank account for non-residents](https://www.uscompanycost.com/us-bank-account-non-residents/) |

The tables come from [US Company Cost](https://www.uscompanycost.com/), a calculator that puts every payment on a timeline for your own start date, state and formation service. A weekly job copies them here when they change.

## Three-year cost by state

<!-- table -->
| State | To form | Each year | 3 years, formed in January | 3 years, formed in September |
|---|---:|---:|---:|---:|
| New Mexico | $50 | $0 | $1,139 | $1,439 |
| Arizona | $50 | $0 | $1,139 | $1,439 |
| Missouri | $50 | $0 | $1,139 | $1,439 |
| Ohio | $99 | $0 | $1,188 | $1,488 |
| Colorado | $50 | $25 | $1,189 | $1,489 |
| Wyoming | $100 | $60 | $1,309 | $1,609 |
| Georgia | $110 | $60 | $1,319 | $1,679 |
| New York | $200 | $4.50 | over $1,348 | over $1,648 |
| Texas | $300 | $0 | $1,389 | $1,689 |
| Washington | $200 | $70 | $1,429 | $1,729 |
| Florida | $125 | $138.75 | $1,491.50 | $1,930.25 |
| Delaware | $110 | $400 | $1,999 | $2,699 |
| Nevada | $425 | $350 | $2,214 | $2,514 |
| California | $70 | $800 | $3,599 | $4,699 |

Checked 2026-12-23.
<!-- /table -->

The totals cover three years for one owner without a US tax number: state fees, formation and registered agent through Northwest, an EIN, and Form 5472 prepared for $300 a year. January means formed on January 15, 2027, September means September 15, 2027.

The month matters because more yearly deadlines fall into the first three years of a company formed in autumn.

## Worth knowing

- **Delaware costs $400 a year, not $300.** House Bill 400 raised the LLC tax from tax year 2026. The first payment at the new rate is due June 1, 2027. [Delaware Division of Corporations](https://corp.delaware.gov/alt-entitytaxinstructions/)
- **Form 5472 is due every year, even with no income.** The penalty for missing it is $25,000. [IRS instructions](https://www.irs.gov/instructions/i5472)
- **A country missing from a bank's refusal list is not a promise.** The bank still reviews each application.

## Columns

### us-llc-costs.csv

| Column | Meaning |
|---|---|
| `state` | State of formation |
| `formation_fee_usd` | One-time state filing fee |
| `yearly_state_cost_usd` | Recurring state cost per year. New York charges $9 every two years, shown as 4.5 |
| `yearly_item` | What the state calls it |
| `deadline_and_rules` | When it is due and what late payment costs |
| `three_year_total_formed_january_usd`, `three_year_total_formed_september_usd` | Totals under the assumptions above |
| `total_is_lower_bound` | `yes` when a required cost has no fixed price. New York newspaper notices are the only case |
| `fee_source`, `yearly_source` | Where the fee was read |
| `checked` | Date of the last check |

### us-bank-country-rules.csv

| Column | Meaning |
|---|---|
| `country_code`, `country` | ISO 3166-1 alpha-2 code and English name |
| `mercury_refuses` | `yes` when the country is on [Mercury's list](https://support.mercury.com/hc/en-us/articles/28771710754580-Prohibited-countries). It applies to where the founder lives |
| `relay_refuses` | `yes` when the country is on [Relay's list](https://support.relayfi.com/hc/en-us/articles/10239600121748-Prohibited-Countries). It applies to residence and citizenship |
| `bluevine_accepts` | `yes` when the country is on [Bluevine's list](https://www.bluevine.com/blog/introducing-bluevine-for-international-business-owners) of accepted countries outside the US |
| `checked` | Date of the last check |

## Limits

- 14 states, not 50. New Jersey and Montana were left out because their sources disagreed.
- Six states (Arizona, Georgia, Missouri, New Mexico, Ohio, Washington) rely partly on secondary sources. The source columns show which.
- This is not legal or tax advice. Check the source before you pay.

Found a mistake? Open an issue with a link to the source, or write to hello@uscompanycost.com.

## Licence

[CC BY 4.0](LICENSE). You may copy, change and publish the data, also commercially, if you credit US Company Cost with a link:

> Source: [US Company Cost](https://www.uscompanycost.com/data/) (CC BY 4.0)

US Company Cost has no paid partnerships today and plans to use affiliate links. They do not affect these tables.
