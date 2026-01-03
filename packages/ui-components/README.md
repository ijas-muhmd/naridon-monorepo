# Naridon UI Components

A shared UI component library built with React, TypeScript, shadcn/ui, and Tailwind CSS. Designed to replace Polaris components in the Shopeec project and enable cross-platform compatibility (Shopify, Shopware, BigCommerce, WooCommerce).

## 🎯 Goal

Replace Polaris UI components in Shopeec with a custom component library that:
- Matches Polaris API exactly (easy migration)
- Works across all e-commerce platforms
- Uses shadcn/ui + Tailwind CSS for styling
- Can be used as a shared library

## 📦 What We Built

### Core Components Created

1. **Modal** (`src/components/shared/Modal.tsx`)
   - Matches Polaris Modal API exactly
   - Supports `open`, `onClose`, `title`, `primaryAction`, `secondaryActions`
   - Includes `Modal.Section` subcomponent
   - Built on shadcn/ui Dialog component

2. **TextField** (`src/components/shared/TextField.tsx`)
   - Text input with label and help text
   - Supports multiline (textarea mode)
   - Error state handling

3. **Checkbox** (`src/components/shared/Checkbox.tsx`)
   - Checkbox with custom label support
   - Matches Polaris Checkbox API

4. **Banner** (`src/components/shared/Banner.tsx`)
   - Alert/banner component
   - Supports `tone` variants (info, success, warning, critical)

5. **BlockStack** (`src/components/shared/BlockStack.tsx`)
   - Layout component for vertical stacking
   - Supports Polaris-style gap spacing

6. **Text** (`src/components/shared/Text.tsx`)
   - Typography component
   - Supports variants and tones

### Base Components (from shadcn/ui)

- Button
- Dialog
- Input
- Checkbox
- Alert
- Label

## 🚀 Current Status

✅ Project setup complete  
✅ Tailwind CSS configured  
✅ shadcn/ui integrated  
✅ Modal component built and demo created  
✅ TypeScript configured  
✅ Build system working  

## 📁 Project Structure

```
naridon-ui-components/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn/ui base components
│   │   └── shared/          # Our custom components (Modal, TextField, etc.)
│   ├── lib/
│   │   └── utils.ts         # cn() utility function
│   ├── App.tsx              # Demo app
│   └── main.tsx
├── components.json          # shadcn/ui config
├── tailwind.config.js
└── package.json
```

## 🧪 Testing

Run the demo app:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

## 📝 Next Steps

1. **Styling**: Match Polaris styling exactly (colors, spacing, typography)
2. **More Components**: Build remaining components (Table, Card, etc.)
3. **Package Setup**: Configure for npm publishing or monorepo workspace
4. **Integration**: Replace Polaris in Shopeec project

## 🔄 Integration Options

### Option 1: npm Package (Recommended for publishing)
- Publish to npm (public or private)
- Install in Shopeec: `npm install @naridon/ui-components`
- Import: `import { Modal } from '@naridon/ui-components'`

### Option 2: Monorepo Workspace (Recommended for development)
- Use npm workspaces or pnpm workspaces
- Link packages locally
- Faster iteration during development

### Option 3: Copy Components (Quickest for now)
- Copy `src/components/shared/` to Shopeec
- Update imports
- No package management needed

## 📚 Component API Examples

### Modal (Matches Polaris API)

```tsx
import { Modal } from '@naridon/ui-components'

<Modal
  open={isOpen}
  onClose={() => setIsOpen(false)}
  title="Configure Active Models"
  primaryAction={{
    content: "Save Configuration",
    onAction: handleSave,
  }}
  secondaryActions={[
    { content: "Cancel", onAction: () => setIsOpen(false) },
  ]}
>
  <Modal.Section>
    {/* Your content here */}
  </Modal.Section>
</Modal>
```

## 🛠️ Tech Stack

- **React 19** + **TypeScript**
- **shadcn/ui** - Component library (you own the code)
- **Tailwind CSS** - Styling framework
- **Radix UI** - Headless primitives (via shadcn/ui)
- **Vite** - Build tool


