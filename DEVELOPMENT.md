# Code Quality Guidelines

## Prerequisites

This project uses **Yarn** as the package manager. Make sure you have Yarn installed:

```bash
npm install -g yarn
```

## Setup for New Developers

1. **Install recommended VS Code extensions:**
   - ESLint
   - Prettier - Code formatter
   - Tailwind CSS IntelliSense

2. **Install dependencies:**

   ```bash
   yarn install
   ```

3. **Prepare Git hooks:**
   ```bash
   yarn husky install
   ```

## Development Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn lint` - Run ESLint to check for issues
- `yarn lint:fix` - Fix ESLint issues automatically
- `yarn format` - Format code with Prettier
- `yarn format:check` - Check if code is properly formatted
- `yarn type-check` - Run TypeScript type checking
- `yarn pre-commit` - Run linting and formatting (used by Git hooks)

## Code Quality Enforcement

### Automatic Formatting

- Files are automatically formatted on save (if VS Code is configured)
- Prettier handles code formatting consistently

### Pre-commit Hooks

- ESLint and Prettier run automatically before each commit
- Commits will be rejected if linting errors exist
- Use `yarn lint:fix` to resolve issues

### CI/CD Pipeline

- GitHub Actions runs quality checks on every pull request
- All linting, formatting, and type checking must pass before merging

## Editor Configuration

The project includes VS Code settings for:

- Format on save
- ESLint auto-fix on save
- **Automatic unused import removal on save**
- **Organize imports on save**
- Consistent line endings
- Trailing whitespace removal

### Import Management

VS Code is configured to automatically:

- Remove unused imports when you save a file
- Organize imports alphabetically
- Add missing imports when possible

**Manual commands:**

- **Organize Imports**: `Shift + Alt + O` (Windows/Linux) or `Shift + Option + O` (Mac)
- **Remove Unused Imports**: Available through Command Palette (`Ctrl/Cmd + Shift + P` → "Remove Unused Imports")

## Troubleshooting

### If linting fails:

1. Run `yarn lint` to see all issues
2. Run `yarn lint:fix` to auto-fix what's possible
3. Manually fix remaining issues
4. Run `yarn format` to ensure proper formatting

### If pre-commit hook fails:

1. Fix the linting issues shown in the terminal
2. Stage your changes again: `git add .`
3. Try committing again

## Important Notes

- **Always use Yarn**: This project uses Yarn for package management. Always use `yarn` commands instead of `npm`.
- **Commit yarn.lock**: Always commit changes to `yarn.lock` when dependencies are updated.
- **Fresh installs**: Use `yarn install --frozen-lockfile` in CI/production environments.
