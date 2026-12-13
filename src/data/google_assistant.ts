import type { HomeAssistant } from "../types";

export interface GoogleEntity {
  entity_id: string;
  traits: string[];
  might_2fa: boolean;
  disable_2fa?: boolean | null;
}

export const fetchCloudGoogleEntities = (hass: HomeAssistant) =>
  hass.callWS<GoogleEntity[]>({ type: "cloud/google_assistant/entities" });

export const fetchCloudGoogleEntity = (
  hass: HomeAssistant,
  entity_id: string
) =>
  hass.callWS<GoogleEntity>({
    type: "cloud/google_assistant/entities/get",
    entity_id,
  });

export const syncCloudGoogleEntities = (hass: HomeAssistant) =>
  hass.callApi("POST", "cloud/google_actions/sync");

export const fetchGoogleEntities = (hass: HomeAssistant) =>
  hass.callWS<GoogleEntity[]>({ type: "google_assistant/entities" });

export const fetchGoogleEntity = (hass: HomeAssistant, entity_id: string) =>
  hass.callWS<GoogleEntity>({
    type: "google_assistant/entities/get",
    entity_id,
  });

export const updateGoogleEntityConfig = (
  hass: HomeAssistant,
  entity_id: string,
  disable_2fa: boolean
) =>
  hass.callWS({
    type: "google_assistant/entities/update",
    entity_id,
    disable_2fa,
  });
