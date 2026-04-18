import React from "react";
import { useAtom } from "jotai";
import {
  draftAtom,
  showDraftRestoreAtom,
} from "@/features/editor/atoms/editor-atoms";
import { useTranslation } from "react-i18next";
import {
  Button,
  Group,
  Text,
  Paper,
  ActionIcon,
} from "@mantine/core";
import { IconX, IconRestore } from "@tabler/icons-react";
import { deleteDraft } from "@/features/editor/services/draft-service";
import { pageEditorAtom, titleEditorAtom } from "@/features/editor/atoms/editor-atoms";
import { useAtomValue } from "jotai";
import { useDebouncedCallback } from "@mantine/hooks";

interface DraftRestoreNotificationProps {
  pageId: string;
  onRestore?: () => void;
}

export default function DraftRestoreNotification({
  pageId,
  onRestore,
}: DraftRestoreNotificationProps) {
  const { t } = useTranslation();
  const [draft, setDraft] = useAtom(draftAtom);
  const [showDraftRestore, setShowDraftRestore] = useAtom(showDraftRestoreAtom);
  const pageEditor = useAtomValue(pageEditorAtom);
  const titleEditor = useAtomValue(titleEditorAtom);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const handleRestore = () => {
    if (!draft) return;

    if (titleEditor && draft.title !== undefined) {
      titleEditor.commands.setContent(draft.title || "");
    }

    if (pageEditor && draft.content) {
      pageEditor.commands.setContent(draft.content);
    }

    if (onRestore) {
      onRestore();
    }

    deleteDraft(pageId);
    setShowDraftRestore(false);
    setDraft(null);
  };

  const handleIgnore = () => {
    deleteDraft(pageId);
    setShowDraftRestore(false);
    setDraft(null);
  };

  if (!showDraftRestore || !draft) {
    return null;
  }

  return (
    <Paper
      shadow="md"
      p="md"
      mb="md"
      style={{
        position: "relative",
        backgroundColor: "var(--mantine-color-blue-0)",
        borderLeft: "4px solid var(--mantine-color-blue-6)",
      }}
    >
      <ActionIcon
        onClick={handleIgnore}
        style={{
          position: "absolute",
          top: "8px",
          right: "8px",
        }}
        variant="subtle"
        size="sm"
      >
        <IconX size={16} />
      </ActionIcon>
      
      <Group align="flex-start" gap="md">
        <div style={{ flex: 1 }}>
          <Text fw={500} mb="xs">
            {t("Unsaved changes detected")}
          </Text>
          <Text size="sm" c="dimmed" mb="md">
            {t("You have unsaved changes from {{date}}. Would you like to restore them?", {
              date: formatDate(draft.updatedAt),
            })}
          </Text>
          
          <Group gap="sm">
            <Button
              leftSection={<IconRestore size={16} />}
              onClick={handleRestore}
              size="sm"
            >
              {t("Restore draft")}
            </Button>
            <Button
              variant="default"
              onClick={handleIgnore}
              size="sm"
            >
              {t("Ignore")}
            </Button>
          </Group>
        </div>
      </Group>
    </Paper>
  );
}