-- Create News Table
CREATE TABLE IF NOT EXISTS public.news (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    short_description TEXT,
    content TEXT,
    image_url TEXT,
    category TEXT DEFAULT 'Umumiy',
    author TEXT DEFAULT 'Admin',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable RLS
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to avoid ERROR: 42710)
DROP POLICY IF EXISTS "Allow public read access" ON public.news;
DROP POLICY IF EXISTS "Allow admin full access" ON public.news;
DROP POLICY IF EXISTS "Allow all access" ON public.news;

-- Create policies for news
CREATE POLICY "Allow public read access" ON public.news FOR SELECT USING (true);
CREATE POLICY "Allow all access" ON public.news FOR ALL USING (true);


-- Create Lessons Table
CREATE TABLE IF NOT EXISTS public.lessons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    topic TEXT,
    video_url TEXT,
    thumbnail TEXT,
    duration TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable RLS and create policies for lessons
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read access for lessons" ON public.lessons;
DROP POLICY IF EXISTS "Allow admin full access for lessons" ON public.lessons;
DROP POLICY IF EXISTS "Allow all access for lessons" ON public.lessons;

CREATE POLICY "Allow public read access for lessons" ON public.lessons FOR SELECT USING (true);
CREATE POLICY "Allow all access for lessons" ON public.lessons FOR ALL USING (true);


-- Create Games Table
CREATE TABLE IF NOT EXISTS public.games (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    type TEXT,
    difficulty TEXT,
    thumbnail TEXT,
    link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Enable RLS and create policies for games
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read access for games" ON public.games;
DROP POLICY IF EXISTS "Allow admin full access for games" ON public.games;
DROP POLICY IF EXISTS "Allow all access for games" ON public.games;

CREATE POLICY "Allow public read access for games" ON public.games FOR SELECT USING (true);
CREATE POLICY "Allow all access for games" ON public.games FOR ALL USING (true);
