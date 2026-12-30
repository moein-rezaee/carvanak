package web

import (
	"carvanak/internal/platform/i18n"
	"encoding/json"
	"fmt"
	"net/http"
	"slices"
)

// Only Persian is enabled in the pilot. The catalog itself has no tenant state.
type languagePolicy struct {
	Base    string
	Enabled []string
}

var pilotLanguages = func() languagePolicy {
	var policy languagePolicy
	data, err := builtins.ReadFile("locales/policy.json")
	if err != nil || json.Unmarshal(data, &policy) != nil || !slices.Contains(policy.Enabled, policy.Base) {
		panic("invalid language policy")
	}
	return policy
}()

var coreCatalog = func() *i18n.Catalog {
	c, e := i18n.Load(builtins, "locales/core", pilotLanguages.Base)
	if e != nil {
		panic(e)
	}
	return c
}()

func (r registry) messagesFor(id string) *i18n.Catalog {
	for _, m := range r.modules {
		if m.ID == id {
			return m.messages
		}
	}
	return nil
}

func localizedProblem(c *i18n.Catalog, header, scope, code string) (string, string) {
	base := coreCatalog.Resolve(header, pilotLanguages.Base, pilotLanguages.Enabled)
	detail := base.Text(scope + code)
	if c != nil {
		if text := c.Resolve(header, pilotLanguages.Base, pilotLanguages.Enabled).Text(scope + code); text != "" {
			detail = text
		}
	}
	return base.Text("title." + code), detail
}

// Only the registered module may supply translations for its own examples.
func localizeExamples(raw []byte, c *i18n.Catalog) ([]byte, error) {
	var doc map[string]any
	if err := json.Unmarshal(raw, &doc); err != nil {
		return nil, err
	}
	components, _ := doc["components"].(map[string]any)
	responses, _ := components["responses"].(map[string]any)
	for _, value := range responses {
		response, _ := value.(map[string]any)
		content, _ := response["content"].(map[string]any)
		media, _ := content["application/problem+json"].(map[string]any)
		if media == nil {
			continue
		}
		example, _ := media["example"].(map[string]any)
		code, _ := example["errorCode"].(string)
		title, detail := localizedProblem(c, "", "error.", code)
		if title == "" || detail == "" {
			return nil, fmt.Errorf("missing problem translation %q", code)
		}
		example["title"], example["detail"], example["messageFa"] = title, detail, detail
		response["description"] = detail
	}
	return json.Marshal(doc)
}

func languageHeaders(w http.ResponseWriter, tag string) {
	w.Header().Set("Content-Language", tag)
	w.Header().Add("Vary", "Accept-Language")
}
