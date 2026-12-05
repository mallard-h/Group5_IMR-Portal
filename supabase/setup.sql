/*
 * File: supabase/setup.sql
 * Author: Munachi Amadike
 * Date: December 4th, 2026
 *
 * Description:
 * This file contains the SQL commands needed to set up the movies table
 * in Supabase. It creates the table and enables Row Level Security to help
 * control who can view, add, edit, and delete movies. It also includes
 * the access policies and sample movie records used by the application.
 */

create table public.movies (
  id bigint generated always as identity primary key,
  title text not null,
  actors text[] not null,
  year integer not null
);

-- Enable row-level security.
alter table public.movies enable row level security;

-- Allow logged-in users to view movies.
create policy "Logged-in users can view movies"
  on public.movies for select to authenticated
  using (true);

-- Allow admins to add, edit, and delete movies.
create policy "Admins can add movies"
  on public.movies for insert to authenticated
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can edit movies"
  on public.movies for update to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

create policy "Admins can delete movies"
  on public.movies for delete to authenticated
  using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Add sample movies.
insert into public.movies (title, actors, year) values
  ('The Matrix', array['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss'], 1999),
  ('Inception', array['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page'], 2010),
  ('Spirited Away', array['Rumi Hiiragi', 'Miyu Irino'], 2001),
  ('Interstellar', array['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'], 2014),
  ('The Dark Knight', array['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'], 2008),
  ('Pulp Fiction', array['John Travolta', 'Samuel L. Jackson', 'Uma Thurman'], 1994),
  ('Forrest Gump', array['Tom Hanks', 'Robin Wright', 'Gary Sinise'], 1994),
  ('Gladiator', array['Russell Crowe', 'Joaquin Phoenix', 'Connie Nielsen'], 2000),
  ('Jurassic Park', array['Sam Neill', 'Laura Dern', 'Jeff Goldblum'], 1993),
  ('The Shawshank Redemption', array['Tim Robbins', 'Morgan Freeman', 'Bob Gunton'], 1994);
