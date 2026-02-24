import type { Meta, StoryObj } from "@storybook/react";
import Header from "./Header";

const meta: Meta<typeof Header> = {
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {
  args: {
    title: "Meu Projeto",
    subtitle: "Bem-vindo ao sistema",
  },
};

export const SemSubtitle: Story = {
  args: {
    title: "Apenas título",
  },
};

export const TemaClaro: Story = {
  args: {
    title: "Tema Claro",
    subtitle: "Versão clara",
    backgroundColor: "#f4f4f4",
    textColor: "#000000",
  },
};