# Norway by city bike: all findings

17.2 million rides in Oslo, Bergen and Trondheim: when people ride, what stops them, and how much of it a model can see coming.

This is the long version of [the page](https://meliharik.github.io/norway-bike-analysis/). `report/findings.py` in [nordic-bikes](https://github.com/meliharik/nordic-bikes) writes it from the result files, so its numbers always match them.

## The final whistle, written in bikes

At 23:00 on 11 July 2026 Norway kicked off against England in Miami, and Oslo stopped riding. When extra time was over, 2,057 bikes left their stands within one hour. The same hour of a normal weekend has about 87.

All six matches of the World Cup left the same mark: a quiet city during the game, a wave at the end. Even half time shows. 45 minutes after every kick off the rides pick up for a moment.

> **Why the bike, at two in the morning**
>
> City bikes used to lock at one in the morning. From 11 June, the first day of the tournament, the data has rides at every hour. Oslo also let bars pour through the night until the final, and rental scooters are switched off from 23:00 to 05:00. For a few weeks the city bike was the only small vehicle left at closing time.
>
> The usual level is the median of the same weekday in the weeks around it, without match days. For the match against Senegal, which ended at four in the morning, that level is 9 rides an hour. There were 1,027.

## Half the riders left after 2019

Oslo made 2.2 million rides in its first season and 1.1 million four years later. Trondheim lost 61% in a single year. Bergen kept growing until 2020, then fell to 203,804 rides in 2026, its last season.

Oslo has since found its floor: about 1.1 million rides every year from 2023 on.

### It was the short hops that left

Rides under 750 metres fell by 66% to 74%. Rides over three and a half kilometres fell by 39% to 60%. Evenings lost more than mornings.

That is the footprint of the rental scooter, which came to these streets in the same years and is made for short, unplanned trips. The city of Bergen, too, says that the fall began with the scooters.

> **What the data cannot settle**
>
> The pandemic, new prices and scooters all fall into the same four years. A pandemic alone would hit commutes as well as evenings, and a price rise would hit long and short rides alike, so the shape of the loss points to scooters. It does not prove it.

### It was not the weather

A wet summer costs rides, so a good year can simply be a dry one. I gave every year the weather that is usual for its weeks and counted again. No year in the three cities moves by more than 5%. Bergen's fall from 2020 to 2026 is 79% instead of 81%.

Two stories change. Oslo's best year since 2022 loses its lead: with the usual weather 2026 has 1,128,000 rides and 2024 has 1,139,000. And Trondheim's jump of 2024, when a bus pass began to unlock city bikes, shrinks from 33% to 24%. May 2024 was five degrees warmer than May 2023.

> **How this was measured**
>
> The model of daily rides behind the temperature curve gives every day an effect of its weather. Each day is moved to the average effect that the weather of the same weeks had in all years, and the days are added up again. The ranges come from drawing the model again and again.
>
> The model learns from single days. To see whether it holds for longer spells too, whole months were compared with the same months a year before and after. For every 10 rides that the model gives to the weather, the months show 9 in Bergen, 8 in Oslo and 14 in Trondheim. Some people only wait for the next dry day. That makes the true effect on a whole year smaller, not larger.

### The commute goes last

While the rides became fewer, the share of rush hour grew in all three cities. In Bergen it kept growing until the end, from 44% of the workday rides in 2020 to 53% in 2026. In Trondheim it reached 48% in 2023 and fell to 42%, because most of the rides that came with the bus pass start at other hours.

* **1 November 2026** Bergen takes its green bikes off the street after 4.88 million rides by the city's own count. The scheme cost the city 10 to 12 million kroner a year. Electric bikes are to follow in 2027.
* **+33%** Trondheim in 2024, the year a bus pass began to unlock city bikes. The bus company counts 87,288 rides with the pass, almost half of the total.
* **44% to 53%** Share of Bergen's workday rides that fall in rush hour, 2020 and 2026. As casual riders went, the commute is what stayed.

## A commuting machine that sleeps in on Saturday

In all three cities the week has the same skeleton: a sharp peak at eight, a wider one at four. Bergen is the strictest. A weekend day there carries 47% of a workday, in Trondheim 76%.

Trondheim runs on students. In the last weeks of August its workdays carry 58% more rides than at the start of the month. In Oslo the same step is 10%.

## Cold is a slope, not a cliff

There is no temperature at which Norwegians put the bike away. From 15 degrees down to freezing, rides fall by 33% in Oslo, 40% in Bergen and 44% in Trondheim, step by step. Above 20 degrees the gain flattens out.

> **How this was measured**
>
> A Poisson model of daily rides with smooth curves for temperature, rain and wind, plus weekday, holidays, fresh snow, clouds and daylight. Every half month of every year gets its own level, so a warm day is only compared with colder days at most two weeks away. Bands are 95 percent intervals that allow for runs of similar days.
>
> Snow enters as snowfall over three days. Snow depth from the weather grid was tried first and dropped, because the grid cells of Oslo and Trondheim include forest that stays white for weeks after the streets are clear.

### Commuters get wet, Saturday stays home

The same rain costs 37% of the rides on a workday morning in Oslo and 47% on a weekend afternoon. In Bergen, where it rains most, the morning loss is only 27%.

Riders also see it coming. The dip starts two hours before the first drop.

## On 17 May the bikes are locked

On the national day rides seem to collapse, as if everybody walked in the parade. The hours tell a different story: until two, three or five in the afternoon, depending on the city, next to nothing moves. The stands are closed. In 2019, 2025 and 2026 Oslo kept them shut all day.

In 2020 and 2021 the pandemic cancelled the parades and the stands stayed open. Only those years show what riders do when they have the choice.

* **6 April 2019** (+117%) Bergen, 6,020 rides on the first warm weekend. The median ride took 16 minutes instead of 8 and three times as many ended where they began. People were out for the ride itself.
* **18 April 2019** (0 rides) Bergen and Trondheim both go silent at 06:00 and come back at 13:00. Oslo limps until nine. The three cities ran on one supplier's platform.
* **11 November 2019** (−57%) Oslo, nine centimetres of fresh snow in three days.
* **6 December 2019** (0 rides) Bergen, normal until nine in the morning, then nothing until midnight. A fault, not a mood.
* **21 March 2020** (+91%) Bergen, second weekend of lockdown. With everything closed, the bike was somewhere to go.
* **30 November 2021** (−64%) Oslo, a dusting of snow on frozen ground at minus four degrees.
* **31 March 2022** (+87%) Oslo, the last of three cold weekdays with far too many rides at every hour. I found no reason. It stays on the list for honesty.
* **15 August 2023** (+101%) Trondheim, the week the university starts.

## Bikes roll downhill and stay there

The higher a station sits, the more bikes it loses. In Bergen every ten metres of height cost a station 8.0 points of its balance, in Trondheim 5.1, in Oslo 4.7. People ride down and find another way back up.

So the bikes have to be carried. For every hundred rides, trucks in Oslo move at least 12 bikes and at most 17.

A stand can lose bikes month after month only if somebody brings new ones. So a stand far from even is also one that the trucks visit. In Bergen the riders themselves bring back what they take at 45% of the stands, within one bike of a hundred, in Trondheim at 29% and in Oslo at 20%.

> **How the truck work was bounded**
>
> The lower number only undoes drift that never cancels out over the season. The upper number puts every station back to its morning level each night. What the operator really does lies between the two.

### A tide that turns after lunch

On an average workday 589 bikes in Oslo stand somewhere else at 14:00 than at five in the morning. In Bergen it is 89 at 13:00, in Trondheim 75 at 13:00. In Oslo they roll from the north and east into the old centre and to the harbour, in Bergen they gather around the university. Until midnight most of them are back.

## Tell me your hours and I tell you what you are

Nobody told the computer what is near a station. It only saw when bikes leave and when they arrive, and sorted the stations into five groups. In Oslo it found the offices, the homes, and four stands that belong to the beach and the museums of Bygdøy.

> **How the groups were made**
>
> K means on the square root of each station's hourly shares: departures and arrivals on workdays, departures on weekends. Five groups were set by hand. The silhouette score prefers two, homes and offices, which is correct and dull. The names are mine, given after looking at the map.
>
> The page shows three kinds instead of five. Three is the largest number on which two halves of the weeks agree in all five cities, five shows more of the details.

### Shops help. Hills do not. Most of it stays a mystery

Counting what lies within 300 metres of a stand explains 32% of the difference between busy and quiet stations in Oslo, 44% in Bergen and 9% in Trondheim.

The numbers come from predictions for stations the model had not seen. Trondheim's small, even network gives it almost nothing to hold on to.

## The sweet spot is one kilometre

Closer than that, unlocking and docking a bike is hardly worth it. Further away the pull fades, and at two and a half kilometres half of it is gone. What is on the way counts too: a route with cycling infrastructure all along draws 48% more rides in Oslo than the same distance without any, 43% more in Bergen, 26% more in Trondheim.

> **What this model holds still**
>
> A gravity model with its own size for every origin and every destination, so busy stations cannot pose as good streets. Distance, climb, cycling infrastructure and main roads along the most likely route compete for the rest. Cities also build bike lanes where people already ride, so this is a link, not a promise that a new lane brings that many riders.

## A new stand feeds on its neighbours

When a station opens within 400 metres, the old ones nearby lose rides: 17% in Trondheim and 9% in Oslo. In Bergen the loss is 4% and could be nothing.

It is still a gain for the city. In Oslo a new stand brings 14 rides a day and its neighbours lose 5.

## The price list hides in the ride times

Every pass includes a set number of minutes, and riders hurry to make it. Count the rides that end just before a limit and just after, and the rule shows without reading a price list.

Trondheim changed its rule twice. The cliff stood at 45 minutes until 2019, moved to 60 in 2020, and since 2025 half an hour is the busiest edge: that is the time a bus pass includes.

## The interesting part

So far this report looked back. From here on it looks ahead: how much of a city's cycling can a model know before it happens? Everything below was learned on older rides and scored on newer ones the models had never seen.

## Where is this bike going?

A bike leaves its stand. Which of the 268 others will it reach? Pick a station and a time of the week. The lines show where the model sends the bike, the numbers beside the list show where riders really went in September and October 2026.

### Habit does most of the work

Blind luck would find the right station among five guesses in 1.9% of Oslo's rides. Knowing what usually leaves the stand at that hour, refreshed every night, lifts it to 18%. In Bergen it is 37%.

A neural network that also sees weather, season and distance adds between 0.4 and 1.1 points more. Most of what can be known sits in plain habit. The rest is in the rider's head.

> **How the network works**
>
> Every station gets a short list of numbers for how it behaves as a start and another for how it behaves as an end. The network combines them with time, weather and the way between, and starts from the nightly habit table instead of from zero. How much weight it gets against the table was chosen on weeks before the test.

## How many bikes will leave this stand?

This is the question an operator pays for, and the subject of my thesis. The forecasts are made 1, 3, 6 and 24 hours ahead, hour by hour, and scored on the last five weeks.

### Two graphs, hardly a difference

What a stand usually does at this hour explains 27 to 37% of the change. A model that also sees the weather and the last hours explains 31 to 46%.

On top of that the graphs add next to nothing. Letting stands listen to the stands they trade bikes with moves the squared error by less than 0.4%, a second graph of the routes between them, with climbs, bike lanes and traffic, by less than 0.3%. Only the second graph in Bergen is clear of chance, and it is worth 0.2%.

The dashed line marks the ceiling. A stand in Trondheim sees 0.8 rides an hour, so 53% of the change is single people deciding to ride or not. No model can know that.

What the two graphs are, how they learn, and what they say about bike lanes is in the [findings about all five cities](https://github.com/meliharik/nordic-bikes/blob/main/FINDINGS.md#two-graphs-of-the-same-city).

## Do the streets know something the station does not?

A station with a history carries its streets inside its own numbers. A station that does not exist yet has only its surroundings. If bike lanes matter for forecasting, this is where it should show.

In Oslo it does, a little: bike lanes and traffic around the stand add 3.7 points, likely between 1.0 and 6.4. The same numbers handed out at random add nothing. In Bergen the gain cannot be told from zero, and in Trondheim 75 stations are too few to learn from.

## How it was made

The rides are the open data of Oslo, Bergen and Trondheim Bysykkel: start, end and time of every trip, without any information about the rider. Weather is hourly from Open Meteo, streets and places are from OpenStreetMap, heights from open terrain tiles.

There is no GPS in this data. Wherever a page shows a path, it is the route a careful cyclist would pick between the two stands.

Rides of less than a minute, and rides of less than three minutes back to the same stand, are false starts and were removed. So were rides over three hours and trips to test stations.

**From the published files to the rides in this report**

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| Rows published | 11,183,399 | 4,685,125 | 1,561,338 |
| Published twice | 2,836 | 7,512 | 754 |
| Test or unknown station | 0 | 13 | 48 |
| False starts | 124,915 | 43,852 | 12,999 |
| Longer than three hours | 9,763 | 2,771 | 1,283 |
| Rides kept | 11,045,885 | 4,630,977 | 1,546,254 |
| Silent hours in otherwise busy weeks | 375 | 194 | 243 |

## Sources

* Rides: Oslo Bysykkel, Bergen Bysykkel and Trondheim Bysykkel, Norwegian Licence for Open Government Data 2.0. Weather: Open Meteo, CC BY 4.0. Map data: OpenStreetMap contributors, ODbL.
* For the reasons: [Oslo's opening hours during the World Cup](https://www.oslo.kommune.no/get-file/1509192/4eeb1542c87076d3abf9db35ace4019a2f2713bf54595eaa195c24fc9b022b98), [scooter hours in Oslo](https://scootradar.com/nb/guider/elsparkesykkel-apningstider), [Norway's group matches](https://www.uefa.com/european-qualifiers/news/02a6-20d1592b3f90-2ef16e2c5255-1000--norway-at-the-world-cup-2026-squad-fixtures-group-and-hi/), [Norway against England](https://www.11v11.com/matches/norway-v-england-11-july-2026-393818/), [Bergen's farewell to its bikes](https://www.bergen.kommune.no/hvaskjer/bymiljo/farvel-bysykkel-god-dag-elsykkel), [what the scheme cost Bergen](https://www.tu.no/nyhetsstudio/81165), [rides with the bus pass in Trondheim](https://atb.no/getfile.php/13116038-1734075978/Pressemeldinger/Pressemelding_Fem%20ganger%20rundt%20ekvator%20p%C3%A5%20sykkelsetet%20med%20AtB-billett.pdf), [the 30 minutes it includes](https://www.atb.no/en/news-archive/free-use-of-city-bikes-with-period-ticket-in-the-atb-app), [start of term 2023](https://www.ntnu.edu/studies/880mvs/start-of-studies).

## All the numbers

### Oslo by year

| Year | Rides | Stands | Open days | Rides per open day | Median minutes | Rush hour share | Weekend day against workday | Round trips | Rides with the usual weather | Effect of the weather |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2019 | 2,210,160 | 254 | 249 | 8,876 | 8.6 | 47% | 64% | 1.7% | 2,300,000 | −3.9% |
| 2020 | 1,672,316 | 255 | 287 | 5,826 | 9.6 | 45% | 67% | 1.6% | 1,650,000 | +1.3% |
| 2021 | 1,403,122 | 262 | 361 | 3,885 | 9.4 | 46% | 70% | 1.5% | 1,385,000 | +1.3% |
| 2022 | 1,265,166 | 269 | 359 | 3,522 | 9.1 | 49% | 68% | 1.4% | 1,254,000 | +0.9% |
| 2023 | 1,108,328 | 273 | 355 | 3,119 | 9.2 | 50% | 67% | 1.4% | 1,124,000 | −1.4% |
| 2024 | 1,128,887 | 274 | 353 | 3,194 | 9.3 | 50% | 70% | 1.4% | 1,139,000 | −0.9% |
| 2025 | 1,103,780 | 272 | 357 | 3,090 | 9.3 | 50% | 62% | 1.4% | 1,082,000 | +2.0% |
| 2026 | 1,154,126 | 278 | 346 | 3,331 | 8.9 | 47% | 71% | 1.4% | 1,128,000 | +2.3% |

### Bergen by year

| Year | Rides | Stands | Open days | Rides per open day | Median minutes | Rush hour share | Weekend day against workday | Round trips | Rides with the usual weather | Effect of the weather |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2018 | 101,317 | 34 | 184 | 551 | 8.5 | 46% | 58% | 3.0% | 102,000 | −0.6% |
| 2019 | 926,939 | 89 | 361 | 2,567 | 7.8 | 45% | 64% | 2.1% | 918,000 | +1.0% |
| 2020 | 1,054,528 | 105 | 364 | 2,896 | 8.0 | 44% | 62% | 1.9% | 1,023,000 | +3.1% |
| 2021 | 647,823 | 106 | 364 | 1,780 | 8.0 | 47% | 60% | 1.3% | 635,000 | +2.0% |
| 2022 | 532,081 | 108 | 364 | 1,462 | 8.0 | 50% | 52% | 1.2% | 533,000 | −0.3% |
| 2023 | 465,441 | 123 | 364 | 1,279 | 7.8 | 51% | 54% | 1.5% | 473,000 | −1.6% |
| 2024 | 400,223 | 123 | 365 | 1,096 | 7.7 | 52% | 49% | 1.6% | 406,000 | −1.3% |
| 2025 | 298,821 | 112 | 361 | 828 | 7.9 | 53% | 51% | 1.9% | 294,000 | +1.8% |
| 2026 | 203,804 | 108 | 305 | 668 | 7.8 | 53% | 47% | 1.9% | 213,000 | −4.3% |

### Trondheim by year

| Year | Rides | Stands | Open days | Rides per open day | Median minutes | Rush hour share | Weekend day against workday | Round trips | Rides with the usual weather | Effect of the weather |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 2018 | 101,377 | 52 | 197 | 515 | 7.5 | 42% | 72% | 3.0% | 102,000 | −0.1% |
| 2019 | 353,322 | 57 | 233 | 1,516 | 7.8 | 43% | 72% | 2.0% | 355,000 | −0.4% |
| 2020 | 136,660 | 64 | 188 | 727 | 8.4 | 44% | 67% | 1.7% | 133,000 | +2.6% |
| 2021 | 136,240 | 68 | 233 | 585 | 8.4 | 46% | 67% | 1.8% | 136,000 | 0.0% |
| 2022 | 148,067 | 69 | 249 | 594 | 8.4 | 47% | 64% | 1.9% | 149,000 | −0.8% |
| 2023 | 136,467 | 73 | 242 | 563 | 8.6 | 48% | 70% | 2.0% | 140,000 | −2.5% |
| 2024 | 181,845 | 71 | 245 | 742 | 8.6 | 44% | 78% | 2.6% | 174,000 | +4.8% |
| 2025 | 155,483 | 72 | 245 | 635 | 8.4 | 44% | 77% | 2.3% | 154,000 | +1.1% |
| 2026 | 196,793 | 78 | 247 | 797 | 8.1 | 42% | 76% | 2.3% | 196,000 | +0.6% |

### Rides at each temperature, compared with 15 °C

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| −5 °C | −43% | −58% |  |
| 0 °C | −33% | −40% | −44% |
| 5 °C | −26% | −25% | −26% |
| 10 °C | −16% | −11% | −15% |
| 15 °C | 0% | 0% | 0% |
| 20 °C | +13% | +13% | +10% |
| 24 °C | +18% |  | +18% |

### Change of rides in a rainy hour

|  | Oslo, light | Oslo, steady | Oslo, heavy | Bergen, light | Bergen, steady | Bergen, heavy | Trondheim, light | Trondheim, steady | Trondheim, heavy |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| workday 7 to 9 | −17% | −37% | −44% | −19% | −27% | −33% | −12% | −25% | −36% |
| workday 10 to 14 | −19% | −48% | −54% | −25% | −40% | −51% | −22% | −37% | −49% |
| workday 15 to 18 | −19% | −43% | −53% | −20% | −34% | −46% | −16% | −29% | −40% |
| workday 19 to 23 | −29% | −41% | −52% | −31% | −42% | −53% | −24% | −39% | −44% |
| weekend 11 to 18 | −24% | −47% | −53% | −26% | −47% | −52% | −27% | −44% | −44% |

### Holidays, against a normal day of the same weekday, season and weather

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| Ascension Day | −36% | −39% | −31% |
| Christmas Day |  | −81% |  |
| Christmas Eve |  | −82% |  |
| Constitution Day | −57% | −38% |  |
| Easter Monday | −31% | −51% | −51% |
| Easter Sunday | +3% | −5% | −18% |
| Good Friday | −45% | −57% | −48% |
| Labor Day | −21% | −23% | +2% |
| Maundy Thursday | −54% | −63% | −58% |
| New Year's Day |  | −77% |  |
| New Year's Eve |  | −36% |  |
| Pentecost | +1% | +3% | +3% |
| Pentecost Monday | −26% | −43% | −21% |
| Second Day of Christmas |  | −58% |  |

### What the way between two stands does to the number of rides

With the 95 percent range.

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| Cycling infrastructure all the way | +48% (+40% to +56%) | +43% (+17% to +76%) | +26% (+11% to +42%) |
| Main road all the way | +17% (+8% to +27%) | −31% (−44% to −14%) | −15% (−30% to +4%) |
| Ten metres more of climbing and descending | −5% (−6% to −5%) | −7% (−9% to −6%) | −10% (−12% to −9%) |

### Hills, trucks, wandering, surroundings

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| Balance lost per ten metres of height, points | 4.7 | 8.0 | 5.1 |
| Bikes moved by truck per 100 rides, at least | 11.6 | 4.6 | 5.5 |
| and at most | 16.6 | 13.2 | 14.2 |
| Rides that wander | 16% | 15% | 14% |
| Station demand explained by surroundings | 32% | 44% | 9% |

### Oslo: what surrounds the busy stands

Change in rides for one typical step up in each feature.

|  | Effect | 95 percent range |
| --- | ---: | ---: |
| Shops | +19% | +9% to +40% |
| Distance from the centre | −13% | −22% to −7% |
| Height above sea | −11% | −19% to −4% |
| Cinemas, theatres, libraries | +9% | +2% to +18% |
| Other stations within 500 m | −8% | −21% to 0% |
| Cafes and restaurants | +8% | −4% to +22% |
| Parks | +7% | +1% to +14% |
| Tram stops | −7% | −13% to 0% |
| Sports halls and gyms | +6% | 0% to +12% |
| Offices | −5% | −14% to +1% |
| Bars and clubs | −5% | −17% to +3% |
| Beaches and marinas | +4% | −2% to +10% |

### Bergen: what surrounds the busy stands

Change in rides for one typical step up in each feature.

|  | Effect | 95 percent range |
| --- | ---: | ---: |
| Height above sea | −19% | −30% to −12% |
| Beaches and marinas | +19% | +10% to +33% |
| Cafes and restaurants | +12% | +4% to +34% |
| Offices | +10% | −2% to +21% |
| Train or metro stop | +10% | 0% to +27% |
| Parks | −7% | −15% to 0% |
| Distance to water | −7% | −14% to +1% |
| Sports halls and gyms | +6% | −2% to +17% |
| University buildings | −5% | −15% to +2% |
| Shops | +5% | −9% to +12% |
| Bars and clubs | +4% | −5% to +21% |
| Other stations within 500 m | +4% | −7% to +18% |

### Trondheim: what surrounds the busy stands

Change in rides for one typical step up in each feature.

|  | Effect | 95 percent range |
| --- | ---: | ---: |
| Distance to water | −7% | −16% to −2% |
| Offices | −5% | −20% to −1% |
| Height above sea | −5% | −13% to +4% |
| Cinemas, theatres, libraries | +5% | −2% to +24% |
| Other stations within 500 m | +5% | −1% to +23% |
| Cafes and restaurants | +4% | +1% to +30% |
| Parks | +4% | −3% to +18% |
| Tram stops | +4% | −2% to +13% |
| Schools | −3% | −15% to +1% |
| Homes, counted by floors | +3% | −6% to +16% |
| University buildings | −3% | −11% to +4% |
| Sports halls and gyms | +2% | −4% to +12% |

### Where is this bike going?

Right at the first guess / among the first five.

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| random guess | 0.4% / 1.9% | 1.0% / 5.1% | 1.3% / 6.7% |
| most popular station | 1.6% / 6.8% | 3.3% / 14.0% | 3.7% / 12.4% |
| habit of the origin | 4.0% / 13.9% | 9.0% / 29.1% | 6.7% / 24.1% |
| habit at this moment | 5.3% / 16.7% | 12.4% / 35.1% | 7.8% / 26.2% |
| habit, updated nightly | 5.8% / 18.2% | 12.8% / 36.9% | 8.8% / 28.5% |
| habit and network | 6.0% / 18.6% | 13.8% / 38.0% | 9.2% / 29.4% |
| test rides | 271,262 | 38,749 | 70,369 |

### How long will the ride take? Typical miss in minutes

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| one speed for everybody | 1.77 | 1.39 | 1.82 |
| usual time of the pair | 1.53 | 1.11 | 1.63 |
| boosted trees | 1.40 | 0.98 | 1.53 |

### How many bikes will leave each stand? Explained change

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| same hour last week | −13.9% | −26.4% | −32.3% |
| usual level | 37.5% | 32.0% | 27.3% |
| usual level, scaled by the last day | 41.0% | 32.2% | 27.9% |
| boosted trees | 45.8% | 36.2% | 31.5% |
| network, no graph | 45.5% | 36.0% | 31.5% |
| station graph | 45.4% | 36.2% | 31.7% |
| station and route graph | 45.4% | 36.3% | 31.8% |
| two graphs, streets hidden | 45.4% | 36.3% | 31.8% |
| two graphs, streets shuffled | 45.4% | 36.3% | 31.8% |
| ceiling | 58.1% | 44.1% | 46.9% |

Both graphs, by how far ahead:

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| 1 hour | 46.5% | 37.5% | 33.5% |
| 3 hours | 45.2% | 36.3% | 31.8% |
| 6 hours | 45.1% | 36.0% | 31.2% |
| 24 hours | 44.6% | 35.5% | 30.5% |

Reduction of the squared error, with the 95 percent range from drawing whole test days again:

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| station graph, against network, no graph | −0.24% (−0.62% to +0.15%) | +0.21% (−0.02% to +0.44%) | +0.30% (−0.14% to +0.72%) |
| station and route graph, against station graph | −0.03% (−0.11% to +0.04%) | +0.23% (+0.01% to +0.46%) | +0.09% (−0.18% to +0.40%) |
| station and route graph, against network, no graph | −0.27% (−0.64% to +0.10%) | +0.44% (+0.18% to +0.73%) | +0.40% (+0.08% to +0.71%) |
| station and route graph, against two graphs, streets hidden | 0.00% (0.00% to +0.01%) | +0.01% (0.00% to +0.01%) | −0.01% (−0.02% to 0.00%) |
| station and route graph, against two graphs, streets shuffled | 0.00% (−0.01% to +0.01%) | 0.00% (0.00% to +0.01%) | −0.01% (−0.02% to 0.00%) |
| station and route graph, against boosted trees | −0.87% (−1.64% to −0.14%) | +0.26% (−0.20% to +0.72%) | +0.44% (−0.11% to +0.99%) |
| boosted trees, against usual level | +13.34% (+7.81% to +19.75%) | +6.16% (+3.30% to +9.53%) | +5.67% (+3.74% to +7.84%) |

### The same contest in early summer: explained change

Five weeks until the middle of June, Oslo until 2026-06-14, Bergen until 2026-06-14, Trondheim until 2026-06-14.

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| same hour last week | −17.0% | −31.8% | −62.9% |
| usual level | 33.0% | 29.9% | 14.3% |
| usual level, scaled by the last day | 34.9% | 28.7% | 14.8% |
| boosted trees | 41.3% | 35.3% | 20.6% |
| network, no graph | 41.7% | 35.1% | 20.9% |
| station graph | 41.7% | 35.4% | 21.3% |
| station and route graph | 41.8% | 35.3% | 21.2% |
| two graphs, streets hidden | 41.8% | 35.3% | 21.2% |
| ceiling | 59.2% | 47.7% | 45.0% |

Reduction of the squared error in early summer, with the 95 percent range from drawing whole test days again:

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| station graph, against network, no graph | 0.00% (−0.47% to +0.44%) | +0.49% (+0.20% to +0.78%) | +0.52% (+0.20% to +0.84%) |
| station and route graph, against station graph | +0.18% (+0.06% to +0.30%) | −0.11% (−0.31% to +0.07%) | −0.15% (−0.37% to +0.04%) |
| station and route graph, against network, no graph | +0.18% (−0.27% to +0.59%) | +0.38% (+0.06% to +0.66%) | +0.36% (+0.01% to +0.71%) |
| station and route graph, against two graphs, streets hidden | 0.00% (0.00% to 0.00%) | +0.01% (0.00% to +0.01%) | 0.00% (−0.01% to +0.02%) |
| station and route graph, against boosted trees | +0.85% (−0.26% to +1.85%) | +0.12% (−0.46% to +0.68%) | +0.82% (+0.14% to +1.58%) |
| boosted trees, against usual level | +12.32% (+8.89% to +15.70%) | +7.66% (+3.90% to +12.56%) | +7.35% (+5.17% to +9.69%) |

### What each piece of knowledge adds, one day ahead

Points of explained change on top of the line before. In brackets the 95 percent range of the squared error that it removes.

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| the habit alone explains | 37.5% | 32.0% | 27.3% |
| the last hours and days | +3.7 (+3.1% to +9.1%) | +0.4 (−2.5% to +3.7%) | +0.6 (−1.1% to +2.6%) |
| the calendar | +0.6 (+0.4% to +1.6%) | 0.0 (−0.6% to +0.5%) | +0.2 (−0.7% to +1.3%) |
| the weather | +2.9 (+1.7% to +9.8%) | +2.9 (+2.3% to +6.6%) | +1.9 (+1.2% to +4.3%) |
| what is around | 0.0 (−0.4% to +0.5%) | −0.2 (−0.5% to 0.0%) | +0.3 (0.0% to +0.8%) |

### How well can a stand without a past be guessed?

Explained difference between stands the model has never seen, as one kind of knowledge after another is added.

|  | Oslo | Bergen | Trondheim |
| --- | ---: | ---: | ---: |
| place in the city | 22.5% | 28.6% | 16.0% |
| what is around | 34.0% | 43.1% | 22.3% |
| the streets | 37.6% | 43.6% | 19.3% |
| the streets, shuffled | 33.3% | 42.8% | 21.4% |
| added by the streets, points | +3.7 (+1.0 to +6.4) | +0.5 (−2.4 to +3.4) | −3.0 (−5.9 to −0.4) |
