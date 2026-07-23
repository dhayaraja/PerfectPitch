/*
    SETUP
*/
// Express
var express = require('express');   // We are using the express library for the web server
var app     = express();            // We need to instantiate an express object to interact with the server in our code
const bodyParser = require('body-parser');
PORT        = 1952;                 // Set a port number at the top so it's easy to change in the future

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static('public'));  // This tells the server to try to match requests with files in the "public" folder

// Database
var db = require('./db-connector')

// html
top = ` <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset='utf-8'>
                <meta http-equiv='X-UA-Compatible' content='IE=edge'>
                <title>Users</title>
                <meta name='viewport' content='width=device-width, initial-scale=1'>
                <link rel='stylesheet' type='text/css' media='screen' href='main.css'>
                <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
                <link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png">
                <link rel="icon" type="image/png" sizes="16x16" href="favicon-16x16.png">
                <link rel="manifest" href="site.webmanifest">
                <link rel="icon" type="image/png" sizes="512x512" href="android-chrome-512x512.png">
                <link rel="icon" type="image/png" sizes="192x192" href="android-chrome-192x192.png">
            </head>
        <body>
            <header>
                <h1>`

nav = `    </h1>
        </header>
        <nav>
            <a href="index.html">Home</a>
            <a href="songs.html">Songs</a>
            <a href="artists.html">Artists</a>
            <a href="genres.html">Genres</a>
            <a href="users.html">Users</a>
            <a href="preferences.html">Preferences</a>
            <a href="genres_has_artists.html">Genres has Artists</a>
            <a href="genres_has_songs.html">Genres has Songs</a>
        </nav>
        <main>
                <table>
                    <thead>
                        <tr>`

/*
    ROUTES
*/

app.get('/users.html', function(req, res){
    // Render users table from database in html
    db.pool.query('SELECT * FROM Users', function(err, rows, fields){
        if(err){
            res.status(500).json({error: err.message});
            return;
        }
        console.log(rows);
        let title = 'Users';
        let tablehtml = top + title + nav;
        for (var i in rows[0]){
            tablehtml += `<th>${i}</th>`;
        }
        tablehtml += `</tr></thead><tbody>`;
        for (var i in rows){
            tablehtml += `<tr>`;
            for (var j in rows[i]){
                tablehtml += `<td>${rows[i][j]}</td>`;
            }
            tablehtml += `</tr>`;
        }
        tablehtml += `</tbody></table>
                <h2>Add User</h2>
                <form action="/addUser" method="POST">
                    <label for="user_name">User Name:</label>
                    <input type="text" id="user_name" name="user_name">
                    <button type="submit">Add User</button>
                </form>
                <h2>Update User</h2>
                <form action="/updateUser" method="POST">
                    <label for="user_id">User ID:</label>
                    <select id="user_id" name="user_id">`;
        for (var i in rows){
            tablehtml += `<option value="${rows[i].user_id}">${rows[i].user_name}</option>`;
        }
        tablehtml += `</select>
                    <label for="user_name">New User Name:</label>
                    <input type="text" id="user_name" name="user_name">
                    <button type="submit">Update User</button>
                </form>
                <h2>Delete User</h2>
                <form action="/deleteUser" method="POST">
                    <label for="user_id">User ID:</label>
                    <select id="user_id" name="user_id">`;
        for (var i in rows){
            tablehtml += `<option value="${rows[i].user_id}">${rows[i].user_name}</option>`;
        }
        tablehtml += `</select>
                    <button type="submit">Delete User</button>
                </form>
                </main>
                <footer>
                    <p>&#169; 2024 Perfect Pitch</p>
                </footer>
                </body>
                </html>`;
        res.send(tablehtml);
    });
});

app.post('/addUser', function(req, res){
    const { user_id, user_name } = req.body;
    db.pool.query('INSERT INTO Users (user_id, user_name) VALUES (NULL, ?)', [user_name], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/users.html');
    });
});

app.post('/updateUser', function(req, res){
    const { user_id, user_name } = req.body;
    db.pool.query('UPDATE Users SET user_name = ? WHERE user_id = ?', [user_name, user_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/users.html');
    });
});

app.post('/deleteUser', function(req, res){
    const { user_id } = req.body;
    db.pool.query('DELETE FROM Users WHERE user_id = ?', [user_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/users.html');
    });
});

app.get('/artists.html', function(req, res){
    // Render users table from database in html
    db.pool.query('SELECT * FROM Artists', function(err, rows, fields){
        if(err){
            res.status(500).json({error: err.message});
            return;
        }
        console.log(rows);
        let title = 'Artists';
        let tablehtml = top + title + nav;
        for (var i in rows[0]){
            tablehtml += `<th>${i}</th>`;
        }
        tablehtml += `</tr></thead><tbody>`;
        for (var i in rows){
            tablehtml += `<tr>`;
            for (var j in rows[i]){
                tablehtml += `<td>${rows[i][j]}</td>`;
            }
            tablehtml += `</tr>`;
        }
        tablehtml += `</tbody></table>
        <h2>Add Artist</h2>
        <form action="/addArtist" method="POST">
            <label for="artist_name">Artist Name:</label>
            <input type="text" id="artist_name" name="artist_name">
            <button type="submit">Add Artist</button>
        </form>
        <h2>Update Artist</h2>
        <form action="/updateArtist" method="POST">
            <label for="artist_id">Artist ID:</label>
            <select id="artist_id" name="artist_id">`;
        for (var i in rows){
            tablehtml += `<option value="${rows[i].artist_id}">${rows[i].artist_name}</option>`;
        }
        tablehtml += `</select>
            <label for="artist_name">New Artist Name:</label>
            <input type="text" id="artist_name" name="artist_name">
            <button type="submit">Update Artist</button>
        </form>
        <h2>Delete Artist</h2>
        <form action="/deleteArtist" method="POST">
            <label for="artist_id">Artist ID:</label>
            <select id="artist_id" name="artist_id">`;
        for (var i in rows){
            tablehtml += `<option value="${rows[i].artist_id}">${rows[i].artist_name}</option>`;
        }
        tablehtml += `</select>
            <button type="submit">Delete Artist</button>
        </form>
        </main>
        <footer>
            <p>&#169; 2024 Perfect Pitch</p>
        </footer>
        </body>
        </html>`;
        res.send(tablehtml);
    });
});


app.post('/addArtist', function(req, res){
    const { artist_name } = req.body;
    db.pool.query('INSERT INTO Artists (artist_id, artist_name) VALUES (NULL, ?)', [artist_name], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/artists.html');
    });
});

app.post('/updateArtist', function(req, res){
    const { artist_id, artist_name } = req.body;
    db.pool.query('UPDATE Artists SET artist_name = ? WHERE artist_id = ?', [artist_name, artist_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/artists.html');
    });
});

app.post('/deleteArtist', function(req, res){
    const { artist_id } = req.body;
    db.pool.query('DELETE FROM Artists WHERE artist_id = ?', [artist_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/artists.html');
    });
});

app.get('/genres.html', function(req, res){
        // Render genres table from database in html
        db.pool.query('SELECT * FROM Genres', function(err, rows, fields){
            if(err){
                res.status(500).json({error: err.message});
                return;
            }
            console.log(rows);
            let title = 'Genres';
            let tablehtml = top + title + nav;
            for (var i in rows[0]){
                tablehtml += `<th>${i}</th>`;
            }
            tablehtml += `</tr></thead><tbody>`;
            for (var i in rows){
                tablehtml += `<tr>`;
                for (var j in rows[i]){
                    tablehtml += `<td>${rows[i][j]}</td>`;
                }
                tablehtml += `</tr>`;
            }
            tablehtml += `</tbody></table>
            <h2>Add Genre</h2>
            <form action="/addGenre" method="POST">
                <label for="genre_name">Genre Name:</label>
                <input type="text" id="genre_name" name="genre_name">
                <label for="genre_description">Genre Description:</label>
                <input type="text" id="genre_description" name="genre_description">
                <button type="submit">Add Genre</button>
            </form>
            <h2>Update Genre</h2>
            <form action="/updateGenre" method="POST">
                <label for="genre_id">Genre ID:</label>
                <select id="genre_id" name="genre_id">`;
            for (var i in rows){
                tablehtml += `<option value="${rows[i].genre_id}">${rows[i].genre_name}</option>`;
            }
            tablehtml += `</select>
                <label for="genre_name">New Genre Name:</label>
                <input type="text" id="genre_name" name="genre_name">
                <label for="genre_description">New Genre Description:</label>
                <input type="text" id="genre_description" name="genre_description">
                <button type="submit">Update Genre</button>
            </form>
            <h2>Delete Genre</h2>
            <form action="/deleteGenre" method="POST">
                <label for="genre_id">Genre ID:</label>
                <select id="genre_id" name="genre_id">`;
            for (var i in rows){
                tablehtml += `<option value="${rows[i].genre_id}">${rows[i].genre_name}</option>`;
            }
            tablehtml += `</select>
                <button type="submit">Delete Genre</button>
            </form>
            </main>
            <footer>
                <p>&#169; 2024 Perfect Pitch</p>
            </footer>
            </body>
            </html>`;
            res.send(tablehtml);
        });
});

app.post('/addGenre', function(req, res){
    const { genre_name, genre_description } = req.body;
    db.pool.query('INSERT INTO Genres (genre_id, genre_name, genre_description) VALUES (NULL, ?, ?)', [genre_name, genre_description], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/genres.html');
    });
});

app.post('/updateGenre', function(req, res){
    const { genre_id, genre_name, genre_description } = req.body;
    db.pool.query('UPDATE Genres SET genre_name = ?, genre_description = ? WHERE genre_id = ?', [genre_name, genre_description, genre_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/genres.html');
    });
});

app.post('/deleteGenre', function(req, res){
    const { genre_id } = req.body;
    db.pool.query('DELETE FROM Genres WHERE genre_id = ?', [genre_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/genres.html');
    });
});

app.get('/songs.html', function(req, res){
    //render songs table from database in html
    db.pool.query('SELECT * FROM Songs', function(err, rows, fields){
        let songs = rows;
        if(err){
            res.status(500).json({error: err.message});
            return;
        }
        console.log(rows);
        let title = 'Songs';
        let tablehtml = top + title + nav;
        for (var i in rows[0]){
            tablehtml += `<th>${i}</th>`;
        }
        tablehtml += `</tr></thead><tbody>`;
        for (var i in rows){
            tablehtml += `<tr>`;
            for (var j in rows[i]){
                tablehtml += `<td>${rows[i][j]}</td>`;
            }
            tablehtml += `</tr>`;
        }
        tablehtml += `</tbody></table>`;

        tablehtml += `
            <h2>Add Song</h2>
            <form action="/addSong" method="POST">
                <label for="artist_id">Artist ID:</label>
                <select id="artist_id" name="artist_id">`;
        db.pool.query('SELECT * FROM Artists', function(err, rows, fields){
            let artists = rows;
            if(err){
                res.status(500).json({error: err.message});
                return;
            }
            for (var i in rows){
                tablehtml += `<option value="${rows[i].artist_id}">${rows[i].artist_name}</option>`;
            }
            tablehtml += `<option value="NULL">NULL</option>`;
            tablehtml += `</select>
                <label for="song_name">Song Name:</label>
                <input type="text" id="song_name" name="song_name">
                <label for="key_name">Key Name:</label>
                <input type="text" id="key_name" name="key_name">
                <label for="chord_lyrics">Chord Lyrics:</label>
                <input type="text" id="chord_lyrics" name="chord_lyrics">
                <button type="submit">Add Song</button>
            </form>`;

            tablehtml += `
            <h2>Update Song</h2>
            <form action="/updateSong" method="POST">
                <label for="song_id">Song ID:</label>
                <select id="song_id" name="song_id">`;
            for (var i in songs){
                tablehtml += `<option value="${songs[i].song_id}">${songs[i].song_name}</option>`;
            }
            tablehtml += `</select>
                <label for="artist_id">Artist ID:</label>
                <select id="artist_id" name="artist_id">`;
                for (var i in artists){
                    tablehtml += `<option value="${artists[i].artist_id}">${artists[i].artist_name}</option>`;
                }
                tablehtml += `<option value="NULL">NULL</option>`;
                tablehtml += `</select>
                <label for="song_name">New Song Name:</label>
                <input type="text" id="song_name" name="song_name">
                <label for="key_name">New Key Name:</label>
                <input type="text" id="key_name" name="key_name">
                <label for="chord_lyrics">New Chord Lyrics:</label>
                <input type="text" id="chord_lyrics" name="chord_lyrics">
                <button type="submit">Update Song</button>
            </form>`;

            tablehtml += `
            <h2>Delete Song</h2>
            <form action="/deleteSong" method="POST">
                <label for="song_id">Song ID:</label>
                <select id="song_id" name="song_id">`;
            for (var i in songs){
                tablehtml += `<option value="${songs[i].song_id}">${songs[i].song_name}</option>`;
            }
            tablehtml += `</select>
                <button type="submit">Delete Song</button>
            </form>`;

            tablehtml += `
                </main>
                <footer>
                    <p>&#169; 2024 Perfect Pitch</p>
                </footer>
                </body>
                </html>`;
            res.send(tablehtml);
        });
    });
});

app.post('/addSong', function(req, res){
    let { artist_id, song_name, key_name, chord_lyrics } = req.body;
    if (artist_id == 'NULL'){
        artist_id = null;
    }
    db.pool.query('INSERT INTO Songs (song_id, artist_id, song_name, key_name, chord_lyrics) VALUES (NULL, ?, ?, ?, ?)', [artist_id, song_name, key_name, chord_lyrics], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/songs.html');
    });
});

app.post('/updateSong', function(req, res){
    let { song_id, artist_id, song_name, key_name, chord_lyrics } = req.body;
    if (artist_id == 'NULL'){
        artist_id = null;
    }
    db.pool.query('UPDATE Songs SET artist_id = ?, song_name = ?, key_name = ?, chord_lyrics = ? WHERE song_id = ?', [artist_id, song_name, key_name, chord_lyrics, song_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/songs.html');
    });
});

app.post('/deleteSong', function(req, res){
    const { song_id } = req.body;
    db.pool.query('DELETE FROM Songs WHERE song_id = ?', [song_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/songs.html');
    });
});

app.get('/preferences.html', function(req, res){
    //render preferences table from database in html
    db.pool.query('SELECT * FROM Preferences', function(err, rows, fields){
        if(err){
            res.status(500).json({error: err.message});
            return;
        }
        console.log(rows);
        let title = 'Preferences';
        let tablehtml = top + title + nav;
        for (var i in rows[0]){
            tablehtml += `<th>${i}</th>`;
        }
        tablehtml += `</tr></thead><tbody>`;
        for (var i in rows){
            tablehtml += `<tr>`;
            for (var j in rows[i]){
                tablehtml += `<td>${rows[i][j]}</td>`;
            }
            tablehtml += `</tr>`;
        }
        tablehtml += `</tbody></table>`;

        tablehtml += `
        <h2>Add Preference</h2>
        <form action="/addPreference" method="POST">
            <label for="user_id">User ID:</label>
            <select id="user_id" name="user_id">`;

        db.pool.query('SELECT * FROM Users', function(err, rows, fields){
            let users = rows;
            if(err){
                res.status(500).json({error: err.message});
                return;
            }
            for (var i in rows){
                tablehtml += `<option value="${rows[i].user_id}">${rows[i].user_name}</option>`;
            }
            tablehtml += `</select>
            <label for="song_id">Song ID:</label>
            <select id="song_id" name="song_id">`;
            db.pool.query('SELECT * FROM Songs', function(err, rows, fields){
                let songs = rows;
                if(err){
                    res.status(500).json({error: err.message});
                    return;
                }
                for (var i in rows){
                    tablehtml += `<option value="${rows[i].song_id}">${rows[i].song_name}</option>`;
                }
                tablehtml += `</select>
                <label for="transpose">Transpose:</label>
                <input type="text" id="transpose" name="transpose">
                <button type="submit">Add Preference</button>
                </form>`;

                tablehtml += `<h2>Update Preference</h2>
                <form action="/updatePreference" method="POST">
                    <label for="user_id">User ID:</label>
                    <select id="user_id" name="user_id">`;
                for (var i in users){
                    tablehtml += `<option value="${users[i].user_id}">${users[i].user_name}</option>`;
                }
                tablehtml += `</select>
                    <label for="song_id">Song ID:</label>
                    <select id="song_id" name="song_id">`;
                for (var i in songs){
                    tablehtml += `<option value="${songs[i].song_id}">${songs[i].song_name}</option>`;
                }
                tablehtml += `</select>
                    <label for="transpose">New Transpose:</label>
                    <input type="text" id="transpose" name="transpose">
                    <button type="submit">Update Preference</button>
                </form>`;

                tablehtml += `<h2>Delete Preference</h2>
                <form action="/deletePreference" method="POST">
                    <label for="user_id">User ID:</label>
                    <select id="user_id" name="user_id">`;
                for (var i in users){
                    tablehtml += `<option value="${users[i].user_id}">${users[i].user_name}</option>`;
                }
                tablehtml += `</select>
                    <label for="song_id">Song ID:</label>
                    <select id="song_id" name="song_id">`;
                for (var i in songs){
                    tablehtml += `<option value="${songs[i].song_id}">${songs[i].song_name}</option>`;
                }
                tablehtml += `</select>
                    <button type="submit">Delete Preference</button>
                </form>`;

                tablehtml += `
                </main>
                <footer>
                    <p>&#169; 2024 Perfect Pitch</p>
                </footer>
                </body>
                </html>`;
                res.send(tablehtml);
            });
        });
    });
});

app.post('/addPreference', function(req, res){
    const { user_id, song_id, transpose } = req.body;
    db.pool.query('INSERT INTO Preferences (user_id, song_id, transpose) VALUES (?, ?, ?)', [user_id, song_id, transpose], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/preferences.html');
    });
});

app.post('/updatePreference', function(req, res){
    const { user_id, song_id, transpose } = req.body;
    db.pool.query('UPDATE Preferences SET transpose = ? WHERE user_id = ? AND song_id = ?', [transpose, user_id, song_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/preferences.html');
    });
});

app.post('/deletePreference', function(req, res){
    const { user_id, song_id } = req.body;
    db.pool.query('DELETE FROM Preferences WHERE user_id = ? AND song_id = ?', [user_id, song_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/preferences.html');
    });
});

app.get('/genres_has_artists.html', function(req, res){
    //render genre_has_artists table from database in html
    db.pool.query('SELECT * FROM Genres_has_Artists', function(err, rows, fields){
        if(err){
            res.status(500).json({error: err.message});
            return;
        }
        console.log(rows);
        let title = 'Genres has Artists';
        let tablehtml = top + title + nav;
        for (var i in rows[0]){
            tablehtml += `<th>${i}</th>`;
        }
        tablehtml += `</tr></thead><tbody>`;
        for (var i in rows){
            tablehtml += `<tr>`;
            for (var j in rows[i]){
                tablehtml += `<td>${rows[i][j]}</td>`;
            }
            tablehtml += `</tr>`;
        }
        tablehtml += `</tbody></table>`;
        
        tablehtml += `
        <h2>Add Genre has Artist</h2>
        <form action="/addGenreArtist" method="POST">
            <label for="genre_id">Genre ID:</label>
            <select id="genre_id" name="genre_id">`;
        db.pool.query('SELECT * FROM Genres', function(err, rows, fields){
            let genres = rows;
            if(err){
                res.status(500).json({error: err.message});
                return;
            }
            for (var i in rows){
                tablehtml += `<option value="${rows[i].genre_id}">${rows[i].genre_name}</option>`;
            }
            tablehtml += `</select>
            <label for="artist_id">Artist ID:</label>
            <select id="artist_id" name="artist_id">`;
            db.pool.query('SELECT * FROM Artists', function(err, rows, fields){
                if(err){
                    res.status(500).json({error: err.message});
                    return;
                }
                for (var i in rows){
                    tablehtml += `<option value="${rows[i].artist_id}">${rows[i].artist_name}</option>`;
                }
                tablehtml += `</select>
                <button type="submit">Add Genre has Artist</button>
            </form>`;

            tablehtml += `
            </main>
            <footer>
                <p>&#169; 2024 Perfect Pitch</p>
            </footer>
            </body>
            </html>`;
            res.send(tablehtml);
            });
        });
    });
});

app.post('/addGenreArtist', function(req, res){
    const { genre_id, artist_id } = req.body;
    db.pool.query('INSERT INTO Genres_has_Artists (genre_id, artist_id) VALUES (?, ?)', [genre_id, artist_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/genres_has_artists.html');
    });
});

app.get('/genres_has_songs.html', function(req, res){
    //render genre_has_songs table from database in html
    db.pool.query('SELECT * FROM Genres_has_Songs', function(err, rows, fields){
        if(err){
            res.status(500).json({error: err.message});
            return;
        }
        console.log(rows);
        let title = 'Genres has Songs';
        let tablehtml = top + title + nav;
        for (var i in rows[0]){
            tablehtml += `<th>${i}</th>`;
        }
        tablehtml += `</tr></thead><tbody>`;
        for (var i in rows){
            tablehtml += `<tr>`;
            for (var j in rows[i]){
                tablehtml += `<td>${rows[i][j]}</td>`;
            }
            tablehtml += `</tr>`;
        }
        tablehtml += `</tbody></table>`;
        
        tablehtml += `
        <h2>Add Genre has Song</h2>
        <form action="/addGenreSong" method="POST">
            <label for="genre_id">Genre ID:</label>
            <select id="genre_id" name="genre_id">`;
        db.pool.query('SELECT * FROM Genres', function(err, rows, fields){
            if(err){
                res.status(500).json({error: err.message});
                return;
            }
            for (var i in rows){
                tablehtml += `<option value="${rows[i].genre_id}">${rows[i].genre_name}</option>`;
            }
            tablehtml += `</select>
            <label for="song_id">Song ID:</label>
            <select id="song_id" name="song_id">`;
            db.pool.query('SELECT * FROM Songs', function(err, rows, fields){
                if(err){
                    res.status(500).json({error: err.message});
                    return;
                }
                for (var i in rows){
                    tablehtml += `<option value="${rows[i].song_id}">${rows[i].song_name}</option>`;
                }
                tablehtml += `</select>
                <button type="submit">Add Genre has Song</button>
            </form>`;

            tablehtml += `
            </main>
            <footer>
                <p>&#169; 2024 Perfect Pitch</p>
            </footer>
            </body>
            </html>`;
            res.send(tablehtml);
            });
        });
    });
});

app.post('/addGenreSong', function(req, res){
    const { genre_id, song_id } = req.body;
    db.pool.query('INSERT INTO Genres_has_Songs (genre_id, song_id) VALUES (?, ?)', [genre_id, song_id], function(err, results){
        if(err){
            res.status(500).json({ error: err.message });
            return;
        }
        res.redirect('/genres_has_songs.html');
    });
});

/*
    LISTENER
*/
app.listen(PORT, function(){            // This is the basic syntax for what is called the 'listener' which receives incoming requests on the specified PORT.
    console.log('Express started on http://localhost:' + PORT + '; press Ctrl-C to terminate.')
});