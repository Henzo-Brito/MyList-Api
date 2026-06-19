import { config } from "dotenv";
import { expand } from "dotenv-expand";
import z from "zod";

expand(config());

const EnvSchema = z.object({
	PORT: z.coerce.string().default("3000"),
	LevelLogger: z.string().default("info"),
    NODE_ENV: z.string().default("development"),
    DATABASE_URL: z.string().url()
});

type Env = z.infer<typeof EnvSchema>;

let env: Env;

try {
	env = EnvSchema.parse(process.env);
} catch (e) {
	console.error("Invalid Env Variables: ");
	console.error(e);
	process.exit(1);
}

export { env };
