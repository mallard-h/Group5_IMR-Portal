import { supabase } from "@/lib/supabase";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export const PATCH = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;
  const result = await request.json();
  const { data, error } = await supabase
  .from("movies")
  .update({ accepted: result.data.accepted })
  .eq("id", id)
  .select();
  if (error) {
  return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
  return Response.json({ error: "No movie with that id." }, { status: 404 });
  }
  return Response.json(data[0]);
  };

export const DELETE = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;

 const { data, error } = await supabase
.from("movies")
.delete()
.eq("id", id)
.select();
if (error) {
return Response.json({ error: error.message }, { status: 500 });
}
if (data.length === 0) {
return Response.json({ error: "No talk with that id." }, { status: 404 });
}
return Response.json({ message: "Deleted." })
};
