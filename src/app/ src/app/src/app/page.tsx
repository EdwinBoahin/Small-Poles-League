
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const wine = "#641C32";
const gold = "#C6A15B";

function value(row: any, keys: string[], fallback: any = "-") {
  for (const key of keys) {
    if (row?.[key] !== undefined && row[key] !== null) {
      return row[key];
    }
  }
  return fallback;
}

export default async function Home() {
  const [
    { data: teams },
    { data: fixtures },
    { data: results },
    { data: standings },
  ] = await Promise.all([
    supabase.from("teams").select("*"),
    supabase.from("fixtures").select("*").order("matchweek"),
    supabase.from("match_results").select("*"),
    supabase.from("league_standings").select("*"),
  ]);

  const allTeams = teams || [];
  const allFixtures = fixtures || [];
  const allResults = results || [];
  const allStandings = standings || [];

  const teamName = (id: number) =>
    allTeams.find((team) => team.id === id)?.name || "TBC";

  const resultFor = (fixtureId: number) =>
    allResults.find((result) =>
      Number(result.fixture_id) === Number(fixtureId)
    );

  const groups = ["A", "B"];

  const matches = [...allFixtures].sort(
    (a, b) =>
      Number(a.matchweek || 0) - Number(b.matchweek || 0)
  );

  const completed = matches.filter((match) => {
    const result = resultFor(match.id);
    return (
      match.status === "Completed" ||
      result !== undefined
    );
  }).length;

  return (
    <main style={{
      background: "#F8F7F4",
      minHeight: "100vh",
      color: "#292323",
      fontFamily: "Arial, sans-serif"
    }}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        a { text-decoration: none; }
        .navlinks { display:flex; gap:24px; flex-wrap:wrap; }
        .navlinks a { color:white; font-size:14px; }
        .section { padding:55px 7%; }
        .team-grid { display:grid; grid-template-columns:1fr 1fr; gap:20px; }
        .team-card { background:white; border-radius:10px; padding:24px; border-top:4px solid #641C32; }
        .fixture { background:white; padding:18px; border-radius:8px; margin-bottom:12px; }
        .table-wrap { overflow-x:auto; }
        table { width:100%; border-collapse:collapse; min-width:480px; }
        th,td { padding:14px 12px; text-align:left; border-bottom:1px solid #eee; font-size:13px; }
        th { color:#641C32; background:#F5F0F1; }
        .gold { color:#C6A15B; }
        @media(max-width:650px) {
          .team-grid { grid-template-columns:1fr; }
          .section { padding:38px 5%; }
          .navlinks { gap:14px; }
          .hero-title { font-size:35px !important; }
        }
      `}</style>

      {/* HEADER */}
      <header style={{
        background: wine,
        padding: "20px 7%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 20
      }}>
        <div>
          <div style={{
            color: "white",
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: 1
          }}>
            SMALL POLES <span className="gold">LEAGUE</span>
          </div>
          <div style={{ color: "#E6D9DC", fontSize: 11 }}>
            OFFICIAL LEAGUE WEBSITE
          </div>
        </div>

        <nav className="navlinks">
          <a href="#home">Home</a>
          <a href="#groups">Groups</a>
          <a href="#standings">Standings</a>
          <a href="#fixtures">Fixtures</a>
          <a href="#knockout">Knockout</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" style={{
        background: wine,
        color: "white",
        padding: "75px 7% 85px"
      }}>
        <div style={{
          maxWidth: 850,
          margin: "auto",
          textAlign: "center"
        }}>
          <div className="gold" style={{
            letterSpacing: 4,
            fontSize: 12,
            fontWeight: 700
          }}>
            THE BEAUTIFUL GAME
          </div>

          <h1 className="hero-title" style={{
            fontSize: 52,
            margin: "18px 0",
            lineHeight: 1.15
          }}>
            SMALL POLES<br />
            <span className="gold">LEAGUE</span>
          </h1>

          <p style={{
            color: "#E9DDE0",
            fontSize: 15,
            lineHeight: 1.8
          }}>
            Follow the fixtures, match results and league standings.
            Every match counts.
          </p>

          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: 15,
            flexWrap: "wrap",
            marginTop: 30
          }}>
            <a href="#standings" style={{
              background: gold,
              color: wine,
              padding: "13px 24px",
              borderRadius: 5,
              fontWeight: 700,
              fontSize: 13
            }}>
              VIEW STANDINGS
            </a>

            <a href="#fixtures" style={{
              border: "1px solid white",
              color: "white",
              padding: "13px 24px",
              borderRadius: 5,
              fontSize: 13
            }}>
              VIEW FIXTURES
            </a>
          </div>
        </div>
      </section>

      {/* LEAGUE SUMMARY */}
      <section style={{
        padding: "25px 7%",
        marginTop: -1
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
          gap: 12
        }}>
          {[
            ["TEAMS", allTeams.length],
            ["GROUPS", 2],
            ["FIXTURES", allFixtures.length],
            ["COMPLETED", completed]
          ].map(([label, number]) => (
            <div key={label} style={{
              background: "white",
              padding: 22,
              textAlign: "center",
              borderRadius: 8,
              borderBottom: `3px solid ${gold}`
            }}>
              <div style={{
                fontSize: 27,
                fontWeight: 800,
                color: wine
              }}>
                {number}
              </div>
              <div style={{
                fontSize: 11,
                color: "#777",
                marginTop: 6,
                letterSpacing: 1
              }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GROUPS */}
      <section className="section" id="groups">
        <h2 style={{ color: wine, marginBottom: 8 }}>
          League Groups
        </h2>
        <p style={{ color: "#777", marginBottom: 28 }}>
          Eight teams competing across two groups.
        </p>

        <div className="team-grid">
          {groups.map((group) => (
            <div className="team-card" key={group}>
              <h3 style={{
                color: wine,
                marginTop: 0,
                borderBottom: "1px solid #eee",
                paddingBottom: 15
              }}>
                GROUP {group}
              </h3>

              {allTeams
                .filter((team) => team.group_name === group)
                .map((team, index) => (
                  <div key={team.id} style={{
                    padding: "13px 0",
                    borderBottom: "1px solid #f0eeee",
                    display: "flex",
                    gap: 12,
                    alignItems: "center"
                  }}>
                    <span className="gold" style={{
                      fontWeight: 700
                    }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <strong>{team.name}</strong>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </section>

      {/* STANDINGS */}
      <section className="section" id="standings"
        style={{ background: "#fff" }}>
        <h2 style={{ color: wine }}>League Standings</h2>
        <p style={{ color: "#777" }}>
          The top two teams in each group advance to the semi-finals.
        </p>

        {groups.map((group) => (
          <div key={group} style={{ marginTop: 30 }}>
            <h3 style={{ color: wine }}>GROUP {group}</h3>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>POS</th>
                    <th>TEAM</th>
                    <th>P</th>
                    <th>W</th>
                    <th>D</th>
                    <th>L</th>
                    <th>GD</th>
                    <th>PTS</th>
                  </tr>
                </thead>
                <tbody>
                  {allStandings
                    .filter((row) =>
                      String(value(row, ["group_name", "group"], "")) === group
                    )
                    .map((row, index) => (
                      <tr key={row.team_id || row.team_name || index}
                        style={{
                          background: index < 2 ? "#FBF8F0" : "white"
                        }}>
                        <td>{value(row, ["position", "rank"], index + 1)}</td>
                        <td><strong>{value(row, ["team_name", "name"])}</strong></td>
                        <td>{value(row, ["played", "matches_played", "p"], 0)}</td>
                        <td>{value(row, ["won", "wins", "w"], 0)}</td>
                        <td>{value(row, ["drawn", "draws", "d"], 0)}</td>
                        <td>{value(row, ["lost", "losses", "l"], 0)}</td>
                        <td>{value(row, ["goal_difference", "goal_diff", "gd"], 0)}</td>
                        <td style={{ color: wine, fontWeight: 800 }}>
                          {value(row, ["points", "pts"], 0)}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
            <p style={{ color: "#888", fontSize: 11 }}>
              Top two teams qualify for the semi-finals.
            </p>
          </div>
        ))}
      </section>

      {/* FIXTURES */}
      <section className="section" id="fixtures">
        <h2 style={{ color: wine }}>Fixtures & Results</h2>
        <p style={{ color: "#777" }}>
          Follow all league matches and their results.
        </p>

        {Array.from(new Set(matches.map((m) => m.matchweek)))
          .sort((a, b) => Number(a) - Number(b))
          .map((week) => (
            <div key={week} style={{ marginTop: 28 }}>
              <h3 style={{
                color: wine,
                borderBottom: `2px solid ${gold}`,
                paddingBottom: 10
              }}>
                MATCHWEEK {week}
              </h3>

              {matches
                .filter((match) => match.matchweek === week)
                .map((match) => {
                  const result = resultFor(match.id);

                  const homeScore = result
                    ? value(result, ["home_score", "home_team_score"], "-")
                    : "-";

                  const awayScore = result
                    ? value(result, ["away_score", "away_team_score"], "-")
                    : "-";

                  return (
                    <div className="fixture" key={match.id}>
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 12
                      }}>
                        <span style={{
                          color: "#999",
                          fontSize: 11
                        }}>
                          GROUP {match.group_name}
                        </span>
                        <span style={{
                          color: "#999",
                          fontSize: 11
                        }}>
                          {match.match_date || "Date TBC"}
                          {match.match_time
                            ? ` · ${match.match_time}`
                            : ""}
                        </span>
                      </div>

                      <div style={{
                        display: "grid",
                        gridTemplateColumns: "1fr auto 1fr",
                        alignItems: "center",
                        gap: 12,
                        padding: "20px 0"
                      }}>
                        <strong>{teamName(match.home_team_id)}</strong>

                        <div style={{
                          color: wine,
                          fontWeight: 800,
                          fontSize: 19,
                          whiteSpace: "nowrap"
                        }}>
                          {result
                            ? `${homeScore} - ${awayScore}`
                            : "VS"}
                        </div>

                        <strong style={{ textAlign: "right" }}>
                          {teamName(match.away_team_id)}
                        </strong>
                      </div>

                      <div style={{
                        fontSize: 11,
                        color: "#999"
                      }}>
                        {match.venue || "Venue TBC"} · {
                          result || match.status === "Completed"
                            ? "COMPLETED"
                            : "UPCOMING"
                        }
                      </div>
                    </div>
                  );
                })}
            </div>
          ))}
      </section>

      {/* KNOCKOUT */}
      <section className="section" id="knockout"
        style={{ background: wine, color: "white" }}>
        <h2 style={{ textAlign: "center" }}>
          The Knockout Stage
        </h2>
        <p style={{
          textAlign: "center",
          color: "#E8DADD",
          marginBottom: 35
        }}>
          Four teams. Three matches. One champion.
        </p>

        <div className="team-grid">
          {[
            ["SEMI-FINAL 1", "Group A - 1st", "Group B - 2nd"],
            ["SEMI-FINAL 2", "Group B - 1st", "Group A - 2nd"]
          ].map((game) => (
            <div key={game[0]} style={{
              background: "#FFFFFF",
              color: wine,
              padding: 25,
              borderRadius: 8,
              textAlign: "center"
            }}>
              <div className="gold" style={{
                fontSize: 12,
                fontWeight: 800
              }}>
                {game[0]}
              </div>
              <h3>{game[1]}</h3>
              <div style={{ color: "#999" }}>VS</div>
              <h3>{game[2]}</h3>
            </div>
          ))}
        </div>

        <div style={{
          maxWidth: 450,
          margin: "25px auto 0",
          padding: 28,
          textAlign: "center",
          border: `1px solid ${gold}`,
          borderRadius: 8
        }}>
          <div className="gold" style={{
            fontSize: 12,
            fontWeight: 800
          }}>
            THE GRAND FINAL
          </div>
          <h2>CHAMPIONSHIP FINAL</h2>
          <p style={{ color: "#E8DADD" }}>
            Semi-final Winner 1 vs Semi-final Winner 2
          </p>
          <div style={{ fontSize: 35, marginTop: 10 }}>🏆</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: "#35101D",
        color: "white",
        textAlign: "center",
        padding: 28
      }}>
        <div style={{
          fontWeight: 800,
          letterSpacing: 1
        }}>
          SMALL POLES <span className="gold">LEAGUE</span>
        </div>
        <p style={{
          fontSize: 12,
          color: "#D5C4C9"
        }}>
          Official League Website
        </p>
        <p style={{
          fontSize: 11,
          color: "#A9959B"
        }}>
          © {new Date().getFullYear()} Small Poles League. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
