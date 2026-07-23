-- Perfect Pitch Database
-- Author: Ajinkya Gokule and Dhaya Rose
-- Group 83

-- GET QUERIES
-- User get queries
-- get all the users
select * from Users;

-- Song get queries
-- get all the songs
select song_id, song_name from Songs;

-- get the song details for a single song with song_id
select song_name, artist_id, song_name, key_name, chord_lyrics from Songs where song_id = :song_id;

-- get the song details for a single song with song_name
select song_id, artist_id, song_name, key_name, chord_lyrics from Songs where song_name = :song_name;

-- get the songs for a particular artist
select song_id, song_name from Songs where artist_id = :artist_id;

-- get the songs for a particular key
select song_id, song_name from Songs where key_name = :key_name;

-- get the songs for a particular genre
select song_id from Genres_has_Songs where genre_id = :genre_id;


-- Artist get queries
-- get all the artists
select artist_id, artist_name from Artists;

-- get all artists from a particular genre
select artist_id from Genres_has_Artists where genre_id = :genre_id;


-- Genre get queries
-- get all the genres
select genre_id, genre_name, genre_description from Genres;


-- Preferences get queries
-- preference for a particular user
select song_id, transpose from Preferences where user_id = :user_id;

-- preference for a particular song for a particular user
select transpose from Preferences where user_id = :user_id and song_id = :song_id;


-- INSERT/UPDATE QUERIES
-- User insert query
insert into Users (user_id, user_name) values (:user_id, :user_name);

-- Artist insert query
insert into Artists (artist_id, artist_name) values (:artist_id, :artist_name);
-- insert into Genres_has_Artists table for an artist
insert into Genres_has_Artists (genre_id, artist_id) values (:genre_id, :artist_id);

-- Genre insert query
insert into Genres (genre_id, genre_name, genre_description) values (:genre_id, :genre_name, :genre_description);

-- Song insert query
insert into Songs (song_id, artist_id, song_name, key_name, chord_lyrics) values (:song_id, :artist_id, :song_name, :key_name, :chord_lyrics);
-- insert into Genres_has_Songs table for a song
insert into Genres_has_Songs (genre_id, song_id) values (:genre_id, :song_id);

-- Preferences insert query
insert into Preferences (user_id, song_id, transpose) values (:user_id, :song_id, :transpose);

-- Preferences update query
update Preferences set transpose = :transpose where user_id = :user_id and song_id = :song_id;


-- DELETE QUERIES
-- Preferences delete query
delete from Preferences where user_id = :user_id and song_id = :song_id;

-- User delete query
delete from Users where user_id = :user_id;

-- Artist delete query
delete from Artists where artist_id = :artist_id;

-- Genre delete query
delete from Genres where genre_id = :genre_id;