import { useState } from "react";
import { useGetPokemonListQuery, useGetPokemonByNameQuery } from "@/services/pokemonApi";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { NavLink } from "react-router";

const TYPE_COLORS: Record<string, string> = {
  normal: "bg-gray-400",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  electric: "bg-yellow-400",
  grass: "bg-green-500",
  ice: "bg-cyan-300",
  fighting: "bg-red-700",
  poison: "bg-purple-500",
  ground: "bg-amber-600",
  flying: "bg-indigo-300",
  psychic: "bg-pink-500",
  bug: "bg-lime-500",
  rock: "bg-amber-800",
  ghost: "bg-purple-700",
  dragon: "bg-indigo-600",
  dark: "bg-gray-700",
  steel: "bg-gray-400",
  fairy: "bg-pink-300",
};

function PokemonDetail({ name }: { name: string }) {
  const { data, isLoading, error } = useGetPokemonByNameQuery(name);

  if (isLoading)
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );

  if (error)
    return (
      <p className="text-destructive text-center p-4">
        Failed to load Pokémon details.
      </p>
    );

  if (!data) return null;

  const artwork =
    data.sprites.other["official-artwork"].front_default ??
    data.sprites.front_default;

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="capitalize text-2xl">{data.name}</CardTitle>
        <CardDescription>#{String(data.id).padStart(3, "0")}</CardDescription>
        <div className="flex gap-2 justify-center mt-2">
          {data.types.map((t) => (
            <Badge
              key={t.type.name}
              className={`${TYPE_COLORS[t.type.name] ?? "bg-gray-500"} text-white capitalize`}
            >
              {t.type.name}
            </Badge>
          ))}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {artwork && (
          <img
            src={artwork}
            alt={data.name}
            className="w-48 h-48 mx-auto object-contain"
          />
        )}
        <div className="grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <p className="text-muted-foreground">Height</p>
            <p className="font-semibold">{data.height / 10} m</p>
          </div>
          <div>
            <p className="text-muted-foreground">Weight</p>
            <p className="font-semibold">{data.weight / 10} kg</p>
          </div>
          <div>
            <p className="text-muted-foreground">Base XP</p>
            <p className="font-semibold">{data.base_experience}</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Stats</h4>
          <div className="space-y-2">
            {data.stats.map((s) => (
              <div key={s.stat.name} className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground w-28 capitalize">
                  {s.stat.name.replace("-", " ")}
                </span>
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div
                    className="bg-primary rounded-full h-2 transition-all"
                    style={{ width: `${Math.min(100, (s.base_stat / 255) * 100)}%` }}
                  />
                </div>
                <span className="text-xs font-mono w-8 text-right">
                  {s.base_stat}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Abilities</h4>
          <div className="flex flex-wrap gap-2">
            {data.abilities.map((a) => (
              <Badge key={a.ability.name} variant="outline" className="capitalize">
                {a.ability.name.replace("-", " ")}
                {a.is_hidden && " (hidden)"}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function PokemonPage() {
  const [offset, setOffset] = useState(0);
  const [selectedPokemon, setSelectedPokemon] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const limit = 12;

  const { data, isLoading, isFetching, error } = useGetPokemonListQuery({
    limit,
    offset,
  });

  return (
    <div className="container mx-auto py-8 px-4 max-w-5xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Pokédex</h1>
          <p className="text-muted-foreground">
            Powered by{" "}
            <a
              href="https://pokeapi.co"
              target="_blank"
              className="underline hover:text-foreground"
            >
              PokéAPI
            </a>{" "}
            &amp; RTK Query
          </p>
        </div>
        <NavLink to="/">
          <Button variant="outline">← Home</Button>
        </NavLink>
      </div>

      {selectedPokemon ? (
        <div className="space-y-4">
          <Button
            variant="ghost"
            onClick={() => setSelectedPokemon(null)}
          >
            ← Back to list
          </Button>
          <PokemonDetail name={selectedPokemon} />
        </div>
      ) : (
        <>
          <div className="mb-4">
            <Input
              placeholder="Filter by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-xs"
            />
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center p-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
            </div>
          ) : error ? (
            <p className="text-destructive text-center">
              Failed to fetch Pokémon list.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {data?.results
                  .filter((p) =>
                    p.name.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((pokemon) => {
                    const id = pokemon.url.split("/").filter(Boolean).pop();
                    return (
                      <Card
                        key={pokemon.name}
                        className="cursor-pointer hover:shadow-lg transition-shadow"
                        onClick={() => setSelectedPokemon(pokemon.name)}
                      >
                        <CardContent className="flex flex-col items-center p-4">
                          <img
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}
                            alt={pokemon.name}
                            className="w-24 h-24 object-contain"
                            loading="lazy"
                          />
                          <p className="capitalize font-medium mt-2">
                            {pokemon.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            #{String(id).padStart(3, "0")}
                          </p>
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>

              <div className="flex items-center justify-center gap-4 mt-8">
                <Button
                  variant="outline"
                  disabled={offset === 0 || isFetching}
                  onClick={() => setOffset((o) => Math.max(0, o - limit))}
                >
                  Previous
                </Button>
                <span className="text-sm text-muted-foreground">
                  {offset + 1}–{Math.min(offset + limit, data?.count ?? 0)} of{" "}
                  {data?.count ?? 0}
                </span>
                <Button
                  variant="outline"
                  disabled={!data?.next || isFetching}
                  onClick={() => setOffset((o) => o + limit)}
                >
                  Next
                </Button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
