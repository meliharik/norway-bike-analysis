# Norway by city bike

[![City bikes of Oslo, Bergen and Trondheim side by side](docs/cover.jpg)](https://meliharik.github.io/norway-bike-analysis/)

17.2 million rides in Oslo, Bergen and Trondheim since 2018: when people ride, what stops them, why half of the riders left, and how much of it a model can see coming.

**[Open the page](https://meliharik.github.io/norway-bike-analysis/)**, go straight to [Oslo](https://meliharik.github.io/norway-bike-analysis/oslo/), [Bergen](https://meliharik.github.io/norway-bike-analysis/bergen/) or [Trondheim](https://meliharik.github.io/norway-bike-analysis/trondheim/), or read [all findings with the numbers behind them](FINDINGS.md).

This project belongs to [Nordic bikes](https://github.com/meliharik/nordic-bikes), next to [Helsinki](https://github.com/meliharik/helsinki-bike-analysis) and [Tartu](https://github.com/meliharik/tartu-bike-analysis).

## Some of what came out

* **Football.** When Norway lost to England on 11 July 2026, 2,057 bikes left their stands in Oslo within an hour of the end. At that hour of a normal weekend it is 87. All six World Cup matches left the same mark, half time included.
* **Who left.** From 2019 to 2023 rides under 750 metres fell by 66 to 74 percent, rides over three and a half kilometres by 39 to 60 percent. The shape points to rental scooters.
* **It was not the weather.** With the weather that is usual for its weeks, Bergen's fall from 2020 to 2026 is 79 percent instead of 81. But Oslo's best year since 2022 loses its lead, and Trondheim's jump of 2024, when the bus pass began to unlock city bikes, shrinks from 33 to 24 percent.
* **The commute goes last.** In 2020 rush hour had 44 percent of the workday rides in Bergen, in 2026 it had 53.
* **Weather.** From 15 degrees down to freezing, rides fall by 33 percent in Oslo, 40 in Bergen and 44 in Trondheim, step by step. There is no temperature at which people stop.
* **17 May.** The collapse on the national day is not a habit. The stands are locked until the afternoon.
* **Hills.** Bikes roll down and stay there. In Bergen every ten metres of height cost a stand eight points of its balance. On a workday 589 bikes in Oslo stand somewhere else at two in the afternoon than at five in the morning.
* **Prediction.** Among five guesses for where a bike is going, the right stand is there in 38 percent of the rides in Bergen, 29 in Trondheim and 19 in Oslo. Plain habit does almost all of that work.
* **The clock tells what is around.** Sorted by their hours alone, the stands of each city fall into three kinds: offices, homes, and the town itself. In Oslo there are five times as many homes around the second kind as around the first.
* **Forecast.** Hour by hour and up to a day ahead, a trained model explains 32 to 45 percent of the change at single stands, where chance alone sets a ceiling of 44 to 58. Two graphs of stands and routes take off half a percent of the error at most, in autumn and in early summer. That question belongs to my master's thesis and has [its own page](https://meliharik.github.io/nordic-bikes/thesis/), in plain words and in technical ones.

## What is in here

| Folder | Content |
| --- | --- |
| `docs/` | The four pages, served by GitHub Pages, with the table behind every chart in a folder `data` |
| `results/` | Every number of the study as JSON |
| `FINDINGS.md` | Everything that was found, in words, and the numbers behind it |
| `run.sh` | From the published files to the page |

The analysis itself is the Python package [`bikelab`](https://github.com/meliharik/nordic-bikes/tree/main/bikelab), which all projects share.

## Run it yourself

```bash
./run.sh
```

It downloads the rides (about 17 million rows), the weather and the street maps, runs every analysis and builds the page. Plan for Python 3.11 and Node 22 or newer, 6 GB of memory and an evening. Everything except the forecasts takes less than an hour.

## Data

| Source | What | Licence |
| --- | --- | --- |
| [Oslo](https://oslobysykkel.no/en/open-data), [Bergen](https://bergenbysykkel.no/en/open-data) and [Trondheim Bysykkel](https://trondheimbysykkel.no/en/open-data) | Start, end and time of every ride | NLOD 2.0 |
| [Open Meteo](https://open-meteo.com) | Hourly weather | CC BY 4.0 |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Streets, places, buildings, water | ODbL |

The data has no information about riders and no GPS. A path on the map is the route a careful cyclist would pick between two stands. Oslo's files begin in April 2019 here. The rides end in December 2026.

The code is under the MIT licence. It does not cover the photos on the page, [their authors and licences](https://github.com/meliharik/nordic-bikes/blob/main/site/photos/README.md) are listed one by one.
