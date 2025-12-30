create table if not exists icon_repro_events (
  id serial primary key,
  created_at timestamptz default now() not null
);

insert into icon_repro_events default values;
