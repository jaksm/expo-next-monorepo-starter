#!/usr/bin/env node

import { execSync } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import inquirer from "inquirer";
import chalk from "chalk";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.join(__dirname, "..", "..");

// Utility functions
const log = {
  info: (msg) => console.log(chalk.blue("ℹ"), msg),
  success: (msg) => console.log(chalk.green("✅"), msg),
  error: (msg) => console.log(chalk.red("❌"), msg),
  warning: (msg) => console.log(chalk.yellow("⚠️"), msg),
  title: (msg) => console.log(chalk.bold.cyan(`\n🚀 ${msg}\n`)),
};

// Input validation functions
const validators = {
  projectName: (input) => {
    const sanitized = input
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
    if (!sanitized) return "Project name cannot be empty";
    if (
      sanitized !==
      input
        .toLowerCase()
        .replace(/[^a-z0-9-]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")
    ) {
      return `Project name will be sanitized to: ${sanitized}`;
    }
    return true;
  },

  companyName: (input) => {
    const sanitized = input.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (!sanitized) return "Company name cannot be empty";
    if (!/^[a-z][a-z0-9]*$/.test(sanitized))
      return "Company name must start with a letter and contain only letters and numbers";
    return true;
  },

  appName: (input) => {
    if (!input.trim()) return "App name cannot be empty";
    if (input.length > 30) return "App name should be 30 characters or less";
    return true;
  },

  scope: (input) => {
    const sanitized = input
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
    if (!sanitized) return "Scope cannot be empty";
    if (!/^[a-z][a-z0-9-]*$/.test(sanitized))
      return "Scope must start with a letter";
    return true;
  },

  bundleId: (input) => {
    const parts = input.split(".");
    if (parts.length < 2)
      return "Bundle ID must have at least 2 parts (e.g., com.company)";
    if (!parts.every((part) => /^[a-z][a-z0-9]*$/i.test(part))) {
      return "Each part must start with a letter and contain only letters and numbers";
    }
    return true;
  },
};

// Sanitization functions
const sanitizers = {
  projectName: (input) =>
    input
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, ""),
  companyName: (input) => input.toLowerCase().replace(/[^a-z0-9]/g, ""),
  appName: (input) => input.trim(),
  scope: (input) =>
    input
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, ""),
  bundleId: (input) => input.toLowerCase(),
};

// File update functions
async function updateJsonFile(filePath, updates) {
  try {
    const content = JSON.parse(fs.readFileSync(filePath, "utf8"));

    for (const [keyPath, value] of Object.entries(updates)) {
      const keys = keyPath.split(".");
      let current = content;

      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }

      current[keys[keys.length - 1]] = value;
    }

    fs.writeFileSync(filePath, JSON.stringify(content, null, 2) + "\n");
    return true;
  } catch (error) {
    log.error(`Failed to update ${filePath}: ${error.message}`);
    return false;
  }
}

async function updateTextFile(filePath, replacements) {
  try {
    let content = fs.readFileSync(filePath, "utf8");

    for (const [search, replace] of replacements) {
      content = content.replace(new RegExp(search, "g"), replace);
    }

    fs.writeFileSync(filePath, content);
    return true;
  } catch (error) {
    log.error(`Failed to update ${filePath}: ${error.message}`);
    return false;
  }
}

async function collectUserInput() {
  log.title("Monorepo Starter Kit Setup");

  const questions = [
    {
      type: "input",
      name: "projectName",
      message: "What is your project name?",
      default: "my-awesome-project",
      validate: validators.projectName,
      filter: sanitizers.projectName,
    },
    {
      type: "input",
      name: "companyName",
      message: "What is your company name?",
      default: "mycompany",
      validate: validators.companyName,
      filter: sanitizers.companyName,
    },
    {
      type: "input",
      name: "mobileAppName",
      message: "What should your mobile app be called?",
      default: "My Mobile App",
      validate: validators.appName,
      filter: sanitizers.appName,
    },
    {
      type: "input",
      name: "scope",
      message: 'What scope should replace "@repo"? (without @)',
      default: "mycompany",
      validate: validators.scope,
      filter: sanitizers.scope,
    },
    {
      type: "input",
      name: "bundleIdBase",
      message: "What is your bundle identifier base?",
      default: "com.mycompany",
      validate: validators.bundleId,
      filter: sanitizers.bundleId,
    },
  ];

  const answers = await inquirer.prompt(questions);

  // Show summary
  console.log(chalk.cyan("\n📋 Configuration Summary:"));
  console.log(`Project Name: ${chalk.yellow(answers.projectName)}`);
  console.log(`Company: ${chalk.yellow(answers.companyName)}`);
  console.log(`Mobile App: ${chalk.yellow(answers.mobileAppName)}`);
  console.log(`Package Scope: ${chalk.yellow("@" + answers.scope)}`);
  console.log(`Bundle ID Base: ${chalk.yellow(answers.bundleIdBase)}`);

  const { confirm } = await inquirer.prompt([
    {
      type: "confirm",
      name: "confirm",
      message: "Do you want to proceed with this configuration?",
      default: true,
    },
  ]);

  if (!confirm) {
    log.info("Setup cancelled by user");
    process.exit(0);
  }

  return answers;
}

async function updateMobileAppConfig(config) {
  log.info("Updating mobile app configuration...");

  // Update main mobile app
  const mobileAppPath = path.join(rootDir, "apps/mobile/app.json");
  await updateJsonFile(mobileAppPath, {
    "expo.name": config.mobileAppName,
    "expo.slug": config.projectName + "-mobile",
    "expo.scheme": config.projectName + "-mobile",
    "expo.ios.bundleIdentifier": `${config.bundleIdBase}.mobile`,
    "expo.android.package": `${config.bundleIdBase}.mobile`,
  });

  // Update mobile app package.json
  const mobilePackagePath = path.join(rootDir, "apps/mobile/package.json");
  await updateJsonFile(mobilePackagePath, {
    name: config.projectName + "-mobile",
  });

  // Update mobile storybook
  const storybookAppPath = path.join(rootDir, "storybook/mobile/app.json");
  await updateJsonFile(storybookAppPath, {
    "expo.name": config.mobileAppName + " Storybook",
    "expo.slug": config.projectName + "-mobile-storybook",
    "expo.scheme": config.projectName + "-mobile-storybook",
    "expo.ios.bundleIdentifier": `${config.bundleIdBase}.mobile.storybook`,
    "expo.android.package": `${config.bundleIdBase}.mobile.storybook`,
  });

  // Update storybook package.json
  const storybookPackagePath = path.join(
    rootDir,
    "storybook/mobile/package.json",
  );
  await updateJsonFile(storybookPackagePath, {
    name: config.projectName + "-mobile-storybook",
  });

  log.success("Mobile app configuration updated");
}

async function updateRootConfig(config) {
  log.info("Updating root configuration...");

  // Update root package.json
  const rootPackagePath = path.join(rootDir, "package.json");
  await updateJsonFile(rootPackagePath, {
    name: config.projectName,
  });

  log.success("Root configuration updated");
}

async function updatePackageScope(config) {
  log.info("Updating package scopes...");

  let totalFilesModified = 0;
  let packageFilesModified = 0;
  let sourceFilesModified = 0;

  const packagesDir = path.join(rootDir, "packages");
  const packages = fs.readdirSync(packagesDir);

  // Update package.json files in packages directory
  for (const pkg of packages) {
    const packagePath = path.join(packagesDir, pkg, "package.json");
    if (fs.existsSync(packagePath)) {
      const success = await updateJsonFile(packagePath, {
        name: `@${config.scope}/${pkg}`,
      });
      if (success) packageFilesModified++;
    }
  }

  // Find all package.json files that might reference @repo
  const findPackageFiles = (dir) => {
    const files = [];
    const items = fs.readdirSync(dir);

    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (
        stat.isDirectory() &&
        !item.startsWith(".") &&
        item !== "node_modules"
      ) {
        files.push(...findPackageFiles(fullPath));
      } else if (item === "package.json") {
        files.push(fullPath);
      }
    }

    return files;
  };

  const allPackageFiles = findPackageFiles(rootDir);

  // Update all @repo references
  for (const packageFile of allPackageFiles) {
    const content = fs.readFileSync(packageFile, "utf8");
    if (content.includes("@repo/")) {
      const success = await updateTextFile(packageFile, [
        ["@repo/", `@${config.scope}/`],
      ]);
      if (success) totalFilesModified++;
    }
  }

  // Update import statements in source and config files
  const findSourceFiles = (
    dir,
    extensions = [".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".json"],
  ) => {
    const files = [];
    const items = fs.readdirSync(dir);

    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);

      if (
        stat.isDirectory() &&
        !item.startsWith(".") &&
        item !== "node_modules"
      ) {
        files.push(...findSourceFiles(fullPath, extensions));
      } else if (
        extensions.some((ext) => item.endsWith(ext)) ||
        item === "eslint.config.js"
      ) {
        files.push(fullPath);
      }
    }

    return files;
  };

  const sourceFiles = findSourceFiles(rootDir);

  for (const sourceFile of sourceFiles) {
    const content = fs.readFileSync(sourceFile, "utf8");
    if (content.includes("@repo/")) {
      const success = await updateTextFile(sourceFile, [
        ["@repo/", `@${config.scope}/`],
      ]);
      if (success) {
        totalFilesModified++;
        sourceFilesModified++;
      }
    }
  }

  // Show summary
  log.success(`Package scopes updated:`);
  console.log(
    chalk.gray(`  • ${packageFilesModified} package definitions updated`),
  );
  console.log(
    chalk.gray(`  • ${totalFilesModified} dependency references updated`),
  );
  console.log(chalk.gray(`  • ${sourceFilesModified} source files updated`));

  if (totalFilesModified === 0) {
    log.warning(
      "No @repo references found to update. The project may already be configured.",
    );
  }
}

async function runPostSetupInstallation() {
  log.info("Installing updated dependencies...");

  try {
    // Show progress
    console.log(chalk.gray("Running: npm install"));

    // Run npm install with timeout
    execSync("npm install", {
      cwd: rootDir,
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 120000, // 2 minutes timeout
    });

    log.success("Dependencies installed successfully");
    return true;
  } catch (error) {
    if (error.signal === "SIGTERM") {
      log.error("npm install timed out after 2 minutes");
      log.warning("This may indicate a network issue or large dependency tree");
    } else {
      log.error(`Failed to install dependencies: ${error.message}`);
    }
    log.warning('Please run "npm install" manually after setup completes');
    return false;
  }
}

async function showEASSetupGuidance(config) {
  log.title("EAS Build Setup Required");

  console.log(
    chalk.cyan(
      "Your project has been configured! Now you need to set up EAS Build:\n",
    ),
  );

  console.log(chalk.white("1."), chalk.yellow("Install EAS CLI globally:"));
  console.log(chalk.gray("   npm install -g @expo/eas-cli\n"));

  console.log(chalk.white("2."), chalk.yellow("Login to Expo:"));
  console.log(chalk.gray("   eas login\n"));

  console.log(chalk.white("3."), chalk.yellow("Navigate to your mobile app:"));
  console.log(chalk.gray("   cd apps/mobile\n"));

  console.log(chalk.white("4."), chalk.yellow("Configure EAS Build:"));
  console.log(chalk.gray("   eas build:configure\n"));

  console.log(
    chalk.white("5."),
    chalk.yellow('Answer "yes" when prompted to create an EAS project\n'),
  );

  log.warning(
    'Please complete these steps and respond with "continue" when done.',
  );

  const { userAction } = await inquirer.prompt([
    {
      type: "input",
      name: "userAction",
      message: 'Type "continue" when you have completed the EAS setup:',
      validate: (input) => {
        if (input.toLowerCase().trim() === "continue") return true;
        return 'Please type "continue" to proceed';
      },
    },
  ]);

  log.success("Great! Your monorepo starter kit is now fully configured.");

  // Optional validation
  const { runValidation } = await inquirer.prompt([
    {
      type: "confirm",
      name: "runValidation",
      message:
        "Would you like to run lint and type-check to validate the setup?",
      default: true,
    },
  ]);

  if (runValidation) {
    log.info("Running validation checks...");

    try {
      console.log(chalk.gray("Running: npm run lint"));
      execSync("npm run lint", {
        cwd: rootDir,
        stdio: "inherit",
        timeout: 30000, // 30 seconds timeout
      });
      log.success("Lint check passed");
    } catch (error) {
      if (error.signal === "SIGTERM") {
        log.warning("Lint check timed out after 30 seconds");
      } else {
        log.warning(
          "Lint check failed - you may need to fix some issues manually",
        );
      }
    }

    try {
      console.log(chalk.gray("Running: npm run check-types"));
      execSync("npm run check-types", {
        cwd: rootDir,
        stdio: "inherit",
        timeout: 30000, // 30 seconds timeout
      });
      log.success("Type check passed");
    } catch (error) {
      if (error.signal === "SIGTERM") {
        log.warning("Type check timed out after 30 seconds");
      } else {
        log.warning(
          "Type check failed - you may need to fix some issues manually",
        );
      }
    }
  }

  console.log(chalk.cyan("\n🎉 Next Steps:"));
  console.log("• Run", chalk.yellow("npm run dev"), "to start development");
  console.log(
    "• Run",
    chalk.yellow("eas build --profile development"),
    "for your first build",
  );
  console.log("• Check the README.md for more development commands");
}

async function main() {
  try {
    // Check if we're in the right directory
    const packageJsonPath = path.join(rootDir, "package.json");
    if (!fs.existsSync(packageJsonPath)) {
      log.error("This script must be run from the project root directory");
      process.exit(1);
    }

    // Collect user input
    const config = await collectUserInput();

    // Update configurations
    await updateMobileAppConfig(config);
    await updateRootConfig(config);
    await updatePackageScope(config);

    // Install updated dependencies
    await runPostSetupInstallation();

    // Show EAS setup guidance
    await showEASSetupGuidance(config);
  } catch (error) {
    log.error(`Setup failed: ${error.message}`);
    process.exit(1);
  }
}

main();
