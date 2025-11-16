import { DARKPOOLARCIUM_PROGRAM_ADDRESS } from '@project/anchor'
import { AppExplorerLink } from '@/components/app-explorer-link'
import { ellipsify } from '@wallet-ui/react'

export function DarkpoolarciumUiProgramExplorerLink() {
  return <AppExplorerLink address={DARKPOOLARCIUM_PROGRAM_ADDRESS} label={ellipsify(DARKPOOLARCIUM_PROGRAM_ADDRESS)} />
}
