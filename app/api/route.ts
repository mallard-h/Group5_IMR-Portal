import { supabase } from "@/lib/supabase";
export const GET = async () => {
    const { data, error } = await supabase.from("movies").select(" * ").order("id");
if (error) {
return Response.json({ error: error.message }, { status: 500 });
}
return Response.json(data);
};

export const POST = async (request: Request) => {
  const body = await request.json();

  if (!body.success) {
    return Response.json(
      { error: body.error.issues[0].message },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
.from("movies")
.insert(body.data)
.select()
.single();
if (error) {
return Response.json({ error: error.message }, { status: 500 });
}
return Response.json(data, { status: 201 });

};